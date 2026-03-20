/**
 * Azure TTS로 예문 음성 생성
 *
 * 흐름:
 *   1. example_audio_url 없는 카드 조회
 *   2. Azure Speech API로 일본어 TTS 생성 (ja-JP-NanamiNeural)
 *   3. Supabase Storage card-audio 버킷에 {id}_ex.mp3 업로드
 *   4. example_audio_url 컬럼 업데이트
 *
 * 실행: npx ts-node src/database/generate-tts.ts
 */

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const SPEECH_KEY = process.env.AZURE_SPEECH_KEY!;
const SPEECH_REGION = process.env.AZURE_SPEECH_REGION!;
const TTS_URL = `https://${SPEECH_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`;
const BUCKET = 'card-audio';
const CONCURRENCY = 5; // 동시 처리 수

function buildSsml(text: string): string {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return `<speak version='1.0' xml:lang='ja-JP'><voice name='ja-JP-NanamiNeural'>${escaped}</voice></speak>`;
}

async function generateTts(text: string): Promise<Buffer | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(TTS_URL, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': SPEECH_KEY,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-16khz-128kbitrate-mono-mp3',
        'Connection': 'close',
      },
      body: buildSsml(text),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) {
      console.warn(`  TTS 실패 (${res.status}): ${text.slice(0, 20)}`);
      return null;
    }
    return Buffer.from(await res.arrayBuffer());
  } catch (e: any) {
    clearTimeout(timer);
    console.warn(`  TTS 오류: ${e.message} — ${text.slice(0, 20)}`);
    return null;
  }
}

async function uploadAndSave(
  cardId: string,
  audioBuffer: Buffer,
): Promise<boolean> {
  const fileName = `${cardId}_ex.mp3`;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(fileName, audioBuffer, {
      contentType: 'audio/mpeg',
      upsert: true,
    });

  if (uploadError) {
    console.warn(`  업로드 실패 (${cardId}): ${uploadError.message}`);
    return false;
  }

  const { data: { publicUrl } } = supabase.storage
    .from(BUCKET)
    .getPublicUrl(fileName);

  const { error: dbError } = await supabase
    .from('cards')
    .update({ example_audio_url: publicUrl })
    .eq('id', cardId);

  if (dbError) {
    console.warn(`  DB 저장 실패 (${cardId}): ${dbError.message}`);
    return false;
  }
  return true;
}

async function main() {
  if (!SPEECH_KEY || !SPEECH_REGION) {
    console.error('❌ AZURE_SPEECH_KEY 또는 AZURE_SPEECH_REGION이 없습니다.');
    process.exit(1);
  }

  console.log('🔊 Azure TTS 예문 음성 생성 시작...\n');

  // 예문은 있지만 TTS가 없는 카드 전체 조회
  const allCards: Array<{ id: string; examples: any[] }> = [];
  let from = 0;
  const PAGE = 1000;

  while (true) {
    const { data, error } = await supabase
      .from('cards')
      .select('id, examples')
      .not('examples', 'is', null)
      .neq('examples', '[]')
      .is('example_audio_url', null)
      .range(from, from + PAGE - 1);

    if (error) { console.error(error); break; }
    if (!data?.length) break;
    allCards.push(...data);
    if (data.length < PAGE) break;
    from += PAGE;
  }

  console.log(`대상 카드: ${allCards.length}개\n`);

  let success = 0;
  let failed = 0;
  let done = 0;

  // CONCURRENCY 단위로 병렬 처리
  for (let i = 0; i < allCards.length; i += CONCURRENCY) {
    const batch = allCards.slice(i, i + CONCURRENCY);

    await Promise.all(batch.map(async (card) => {
      const sentence = card.examples?.[0]?.sentence;
      if (!sentence) { done++; failed++; return; }

      const audio = await generateTts(sentence);
      done++;

      if (audio) {
        const saved = await uploadAndSave(card.id, audio);
        if (saved) success++;
        else failed++;
      } else {
        failed++;
      }
    }));

    // 진행률 출력 (50개마다)
    if (i % (CONCURRENCY * 10) === 0 || i + CONCURRENCY >= allCards.length) {
      const pct = (done / allCards.length * 100).toFixed(1);
      const elapsed = Math.round((Date.now() - startTime) / 1000);
      const rate = done / (elapsed || 1);
      const remaining = Math.round((allCards.length - done) / rate);
      console.log(`  📊 ${done}/${allCards.length} (${pct}%) — 성공 ${success} / 실패 ${failed} — 남은 시간 ~${remaining}초`);
    }

    // Azure rate limit 방지
    await new Promise(r => setTimeout(r, 100));
  }

  console.log('\n─────────────────────────────────');
  console.log(`✅ 완료: ${success}개 생성`);
  console.log(`❌ 실패: ${failed}개`);
}

const startTime = Date.now();
main().catch(err => {
  console.error('❌ 오류:', err.message);
  process.exit(1);
});
