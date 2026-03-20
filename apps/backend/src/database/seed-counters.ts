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

const COUNTERS = [
  { word: '一日', readings: ['ついたち'], meanings: ['1일', '초하루'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '一日は休みです。', translation: '1일은 쉽니다.' }] },
  { word: '二日', readings: ['ふつか'], meanings: ['2일', '이틀'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '二日待ってください。', translation: '이틀 기다려 주세요.' }] },
  { word: '三日', readings: ['みっか'], meanings: ['3일', '사흘'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '三日休みます。', translation: '사흘 쉽니다.' }] },
  { word: '四日', readings: ['よっか'], meanings: ['4일', '나흘'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '四日に会いましょう', translation: '4일에 만납시다.' }] },
  { word: '五日', readings: ['いつか'], meanings: ['5일', '닷새'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '五日は晴れます。', translation: '5일은 맑습니다.' }] },
  { word: '六日', readings: ['むいか'], meanings: ['6일', '엿새'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '六日に帰ります。', translation: '6일에 돌아갑니다.' }] },
  { word: '七日', readings: ['なのか'], meanings: ['7일', '이레'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '七日は忙しいです。', translation: '7일은 바쁩니다.' }] },
  { word: '八日', readings: ['ようか'], meanings: ['8일', '여드레'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '八日に出発します。', translation: '8일에 출발합니다.' }] },
  { word: '九日', readings: ['ここのか'], meanings: ['9일', '아흐레'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '九日は休みます。', translation: '9일은 쉽니다.' }] },
  { word: '十日', readings: ['とおか'], meanings: ['10일', '열흘'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '十日は大切です。', translation: '10일은 중요합니다.' }] },
];

async function seed() {
  console.log('Seeding counters...');
  for (const item of COUNTERS) {
    const { data: existing } = await supabase.from('cards').select('id').eq('word', item.word).eq('cert_level', 'N5');
    let cardId: string;

    if (!existing || existing.length === 0) {
      const { data: inserted, error } = await supabase.from('cards').insert(item).select('id').single();
      if (error || !inserted) {
        console.error(`Error inserting ${item.word}`, error);
        continue;
      }
      cardId = inserted.id;
    } else {
      cardId = existing[0].id;
    }

    console.log(`Generating high-quality audio for: ${item.word} (${item.readings[0]})`);
    const buffer = await generateTTS(item.readings[0]);
    const fileName = `word_${cardId}_fixed.mp3`;
    const { error: uploadError } = await supabase.storage.from('card-audio').upload(fileName, buffer, { contentType: 'audio/mpeg', upsert: true });
    
    if (!uploadError) {
      const { data: { publicUrl } } = supabase.storage.from('card-audio').getPublicUrl(fileName);
      await supabase.from('cards').update({ audio_url: publicUrl }).eq('id', cardId);
      console.log(`✅ Fixed ${item.word}: ${publicUrl}`);
    } else {
      console.error('Upload error:', uploadError);
    }
  }
}

seed();
