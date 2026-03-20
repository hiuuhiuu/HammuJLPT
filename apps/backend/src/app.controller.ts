import { Controller, Get, Query, Res } from '@nestjs/common';
import { Response } from 'express';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  // Azure Neural TTS 프록시 (고음질Fallback)
  @Get('tts')
  async tts(@Query('text') text: string, @Res() res: Response) {
    if (!text) return res.status(400).send('text required');
    
    try {
      const azureKey = process.env.AZURE_SPEECH_KEY;
      const azureRegion = process.env.AZURE_SPEECH_REGION ?? 'koreacentral';
      const voice = 'ja-JP-NanamiNeural';

      const ssml = `<speak version='1.0' xml:lang='ja-JP'>
        <voice name='${voice}'>
          <prosody rate='-5%'>${text}</prosody>
        </voice>
      </speak>`;

      const upstream = await fetch(
        `https://${azureRegion}.tts.speech.microsoft.com/cognitiveservices/v1`,
        {
          method: 'POST',
          headers: {
            'Ocp-Apim-Subscription-Key': azureKey!,
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': 'audio-16khz-32kbitrate-mono-mp3',
          },
          body: ssml,
        },
      );

      if (!upstream.ok) {
        // Azure 실패시 최후의 수단으로 Google TTS
        const fallbackUrl = `https://translate.googleapis.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=ja&client=gtx`;
        const googleRes = await fetch(fallbackUrl);
        const buffer = await googleRes.arrayBuffer();
        res.set('Content-Type', 'audio/mpeg');
        return res.send(Buffer.from(buffer));
      }

      const buffer = await upstream.arrayBuffer();
      res.set('Content-Type', 'audio/mpeg');
      res.set('Cache-Control', 'public, max-age=86400');
      res.send(Buffer.from(buffer));
    } catch (err) {
      res.status(500).send('TTS processing failed');
    }
  }
}
