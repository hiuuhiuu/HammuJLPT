import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const AZURE_KEY = process.env.AZURE_SPEECH_KEY;
const AZURE_REGION = process.env.AZURE_SPEECH_REGION || 'koreacentral';

async function generateTTS(text: string): Promise<Buffer> {
  const ssml = `<speak version='1.0' xml:lang='ja-JP'><voice name='ja-JP-NanamiNeural'><prosody rate='-5%'>${text}</prosody></voice></speak>`;
  const res = await fetch(`https://${AZURE_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST',
    headers: { 'Ocp-Apim-Subscription-Key': AZURE_KEY!, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-16khz-32kbitrate-mono-mp3' },
    body: ssml,
  });
  return Buffer.from(await res.arrayBuffer());
}

async function fix() {
  console.log('Searching for daily counters...');
  
  const results: any[] = [];
  
  const { data: d1 } = await supabase.from('cards').select('id, word, readings, meanings')
    .or('word.eq.十日,readings.cs.{"とおか"}');
  if (d1) results.push(...d1);

  const { data: d2 } = await supabase.from('cards').select('id, word, readings, meanings')
    .or('meanings.cs.{"10일"},meanings.cs.{"열흘"}');
  if (d2) {
    for (const item of d2) {
      if (!results.find(r => r.id === item.id)) results.push(item);
    }
  }

  if (results.length === 0) {
    console.log('No cards found.');
    process.exit(0);
  }

  for (const card of results) {
    console.log(`Regenerating audio for: ${card.word} (${card.readings?.[0] || ''})`);
    const textToSpeak = card.readings?.[0] || card.word;
    const buffer = await generateTTS(textToSpeak);
    const fileName = `word_${card.id}_fixed_azure.mp3`;
    const { error: uploadError } = await supabase.storage.from('card-audio').upload(fileName, buffer, { contentType: 'audio/mpeg', upsert: true });
    
    if (!uploadError) {
      const { data: { publicUrl } } = supabase.storage.from('card-audio').getPublicUrl(fileName);
      await supabase.from('cards').update({ 
        audio_url: publicUrl,
        meanings: ['10일', '열흘']
      }).eq('id', card.id);
      console.log(`✅ Fixed ${card.word}: ${publicUrl}`);
    } else {
      console.error('Upload error:', uploadError);
    }
  }
  process.exit(0);
}

fix();
