import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  console.log('\n=== TTS 오디오 누락 현황 ===\n');

  const levels = ['N5', 'N4', 'N3', 'N2', 'N1'];
  let totalMissingWord = 0;
  let totalMissingEx = 0;

  for (const lv of levels) {
    const { data, error } = await supabase
      .from('cards')
      .select('id, word, audio_url, example_audio_url, examples')
      .eq('cert_level', lv);

    if (error || !data) { console.error(lv, error); continue; }

    const total = data.length;
    const hasAudio = data.filter(c => c.audio_url).length;
    const missingAudio = data.filter(c => !c.audio_url);

    const hasExamples = data.filter(c => c.examples?.length > 0);
    const hasExAudio = data.filter(c => c.example_audio_url).length;
    const missingExAudio = hasExamples.filter(c => !c.example_audio_url);

    totalMissingWord += missingAudio.length;
    totalMissingEx += missingExAudio.length;

    const wordPct = Math.round((hasAudio / total) * 100);
    const exPct = hasExamples.length > 0 ? Math.round((hasExAudio / hasExamples.length) * 100) : 100;

    console.log(`${lv} (${total}개)`);
    console.log(`  단어 오디오: ${hasAudio}/${total} (${wordPct}%) | 누락 ${missingAudio.length}개`);
    console.log(`  예문 오디오: ${hasExAudio}/${hasExamples.length} (${exPct}%) | 누락 ${missingExAudio.length}개`);
  }

  console.log('\n─────────────────────────────');
  console.log(`총 누락: 단어 ${totalMissingWord}개 | 예문 ${totalMissingEx}개`);
  console.log(`총합: ${totalMissingWord + totalMissingEx}개 TTS 생성 필요`);
}

main().catch(console.error);
