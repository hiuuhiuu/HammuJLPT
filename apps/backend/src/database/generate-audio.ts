/**
 * Azure TTS로 전체 카드 음성 사전 생성
 *
 * 사전 준비:
 *   1. https://azure.microsoft.com 무료 계정 생성
 *   2. "Speech Services" 리소스 생성 (무료 F0 플랜: 월 500K Neural 글자 무료)
 *   3. 키와 지역을 .env에 추가:
 *        AZURE_SPEECH_KEY=your_key_here
 *        AZURE_SPEECH_REGION=koreacentral  (또는 eastasia 등)
 *
 * 실행: npm run generate:audio --prefix apps/backend
 */
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const AZURE_KEY = process.env.AZURE_SPEECH_KEY;
const AZURE_REGION = process.env.AZURE_SPEECH_REGION ?? 'eastasia';
const VOICE = 'ja-JP-NanamiNeural'; // 여성 / 자연스러운 일본어 (Keita=남성)
const BUCKET = 'card-audio';

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function processAudioBatch(
  items: Array<{ id: string; word: string; text: string; fileName: string; column: string }>,
  label: string,
) {
  if (!items.length) { console.log(`${label}: 모두 완료됨\n`); return; }
  console.log(`${label}: 총 ${items.length}개 처리 예정\n`);
  let success = 0, failed = 0;
  for (const item of items) {
    let retries = 3;
    while (retries > 0) {
      try {
        const audio = await generateAzureTTS(item.text);
        const { error: uploadErr } = await supabase.storage
          .from(BUCKET).upload(item.fileName, audio, { contentType: 'audio/mpeg', upsert: true });
        if (uploadErr) throw uploadErr;
        const { data: { publicUrl } } = supabase.storage.from(BUCKET).getPublicUrl(item.fileName);
        const { error: updateErr } = await supabase.from('cards').update({ [item.column]: publicUrl }).eq('id', item.id);
        if (updateErr) throw updateErr;
        success++;
        if (success % 20 === 0 || success <= 5) console.log(`  ✅ ${success}/${items.length} — ${item.word}`);
        break;
      } catch (err: any) {
        retries--;
        if (retries === 0) {
          failed++;
          console.warn(`  ⚠️  ${item.word} 실패 (재시도 소진): ${err.message}`);
        } else {
          console.warn(`  🔄 ${item.word} 재시도 (${3 - retries}/3): ${err.message}`);
          await sleep(500);
        }
      }
    }
    await sleep(55);
  }
  console.log(`  → 완료: 성공 ${success}개 / 실패 ${failed}개\n`);
}

async function generateAzureTTS(text: string): Promise<Buffer> {
  const ssml = `<speak version='1.0' xml:lang='ja-JP'>
    <voice name='${VOICE}'>
      <prosody rate='-5%'>${text}</prosody>
    </voice>
  </speak>`;

  const res = await fetch(
    `https://${AZURE_REGION}.tts.speech.microsoft.com/cognitiveservices/v1`,
    {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': AZURE_KEY!,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-16khz-32kbitrate-mono-mp3',
      },
      body: ssml,
    },
  );

  if (!res.ok) {
    const msg = await res.text();
    throw new Error(`Azure TTS 오류 ${res.status}: ${msg}`);
  }

  return Buffer.from(await res.arrayBuffer());
}

async function ensureBucket() {
  const { data: buckets } = await supabase.storage.listBuckets();
  const exists = buckets?.some((b) => b.name === BUCKET);
  if (!exists) {
    const { error } = await supabase.storage.createBucket(BUCKET, { public: true });
    if (error) throw new Error(`버킷 생성 실패: ${error.message}`);
    console.log(`✅ Storage 버킷 '${BUCKET}' 생성 완료`);
  }
}

async function addAudioUrlColumn() {
  // audio_url 컬럼이 없으면 추가 (이미 있으면 무시)
  const { error } = await supabase.rpc('exec_sql', {
    sql: `ALTER TABLE cards ADD COLUMN IF NOT EXISTS audio_url text;`,
  });
  // exec_sql RPC가 없는 경우 무시 (컬럼이 이미 있을 수 있음)
  if (error) {
    console.log('ℹ️  audio_url 컬럼은 이미 존재하거나 RPC 없음 (계속 진행)');
  } else {
    console.log('✅ audio_url 컬럼 추가 완료');
  }
}

async function main() {
  if (!AZURE_KEY) {
    console.error('❌ AZURE_SPEECH_KEY가 .env에 없습니다.');
    console.error('   apps/backend/.env에 다음을 추가하세요:');
    console.error('   AZURE_SPEECH_KEY=your_key_here');
    console.error('   AZURE_SPEECH_REGION=eastasia');
    process.exit(1);
  }

  console.log('🎵 오디오 사전 생성 시작 (Azure TTS Nanami Neural)...\\n');

  await ensureBucket();
  await addAudioUrlColumn();

  let hasMore = true;
  let batchIndex = 1;

  while (hasMore) {
    console.log(`\\n▶️  Batch ${batchIndex} 시작...`);
    // 두 쿼리 병렬 실행
    const [
      { data: cards, error },
      { data: exCards, error: exError },
    ] = await Promise.all([
      supabase.from('cards').select('id, word, readings, examples').is('audio_url', null).order('cert_level').limit(1000),
      // examples가 빈 배열([])인 카드 제외: jsonb array length > 0 조건 필터
      supabase.from('cards').select('id, word, examples').is('example_audio_url', null).filter('examples', 'neq', '[]').not('examples', 'is', null).order('cert_level').limit(1000),
    ]);

    if (error) throw error;
    if (exError) throw exError;

    const cardsToProcess = cards ?? [];
    const exCardsToProcess = exCards ?? [];

    // 예문 필터 (in-memory): 첫 번째 예문에 sentence가 있는 카드만
    const exItems = exCardsToProcess
      .filter((c) => Array.isArray(c.examples) && (c.examples as any[])[0]?.sentence)
      .map((card) => ({
        id: card.id,
        word: card.word,
        text: (card.examples as any[])[0].sentence as string,
        fileName: `${card.id}_ex.mp3`,
        column: 'example_audio_url',
      }));

    // 처리할 항목이 진짜 없으면 종료
    if (cardsToProcess.length === 0 && exItems.length === 0) {
      console.log('✅ 더 이상 처리할 카드가 없습니다.');
      hasMore = false;
      break;
    }

    // 1단계: 단어 오디오
    if (cardsToProcess.length > 0) {
      await processAudioBatch(
        cardsToProcess.map((card) => ({
          id: card.id,
          word: card.word,
          text: (card.readings as string[])[0] ?? card.word,
          fileName: `${card.id}.mp3`,
          column: 'audio_url',
        })),
        '[1/2] 단어 오디오',
      );
    }

    // 2단계: 예문 오디오
    if (exItems.length > 0) {
      await processAudioBatch(exItems, '[2/2] 예문 오디오');
    }

    batchIndex++;
  }

  console.log(`🎉 전체 완료`);
  process.exit(0);
}

main().catch((err) => {
  console.error('❌ 오류:', err.message);
  process.exit(1);
});
