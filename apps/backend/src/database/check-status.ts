import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  const levels = ['N5', 'N4', 'N3', 'N2', 'N1'];

  console.log('\n=== JLPT 카드 의미 품질 현황 ===\n');

  for (const level of levels) {
    const { data, error } = await supabase
      .from('cards')
      .select('id, word, meanings')
      .eq('cert_level', level);

    if (error) { console.error(level, error); continue; }

    const total = data?.length ?? 0;
    const hasEnglish = (data ?? []).filter(c =>
      c.meanings?.some((m: string) => /^[a-zA-Z]{3,}/.test(m))
    );
    const hasKorean = (data ?? []).filter(c =>
      c.meanings?.some((m: string) => /[가-힣]/.test(m))
    );
    const pct = total > 0 ? Math.round((hasEnglish.length / total) * 100) : 0;
    const status = hasEnglish.length === 0 ? '✅' : hasEnglish.length < total * 0.1 ? '🟡' : '🔴';

    console.log(`${status} ${level}: 전체 ${total}개 | 한국어 ${hasKorean.length}개 | 영어잔존 ${hasEnglish.length}개 (${pct}%)`);
  }

  console.log('\n=== N5 영어 잔존 카드 상세 ===\n');
  const { data: n5 } = await supabase
    .from('cards').select('word, meanings').eq('cert_level', 'N5');
  const n5English = (n5 ?? []).filter(c =>
    c.meanings?.some((m: string) => /^[a-zA-Z]{3,}/.test(m))
  );
  for (const c of n5English) {
    console.log(`  ${c.word}: ${JSON.stringify(c.meanings)}`);
  }
  if (n5English.length === 0) console.log('  (없음 - 완전 완료)');
}

main().catch(console.error);
