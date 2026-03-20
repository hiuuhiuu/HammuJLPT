import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  const fixes = [
    { level: 'N2', word: '武士', meanings: ['사무라이', '무사', '무인'] },
    { level: 'N1', word: '預金', meanings: ['예금', '은행 예금'] },
  ];

  for (const fix of fixes) {
    const { data, error: findErr } = await supabase
      .from('cards')
      .select('id, word, meanings')
      .eq('cert_level', fix.level)
      .eq('word', fix.word)
      .single();

    if (findErr || !data) { console.error(`${fix.word} 조회 실패`); continue; }

    console.log(`수정: ${data.word} ${JSON.stringify(data.meanings)} → ${JSON.stringify(fix.meanings)}`);
    const { error } = await supabase.from('cards').update({ meanings: fix.meanings }).eq('id', data.id);
    if (error) console.error('수정 실패:', error);
    else console.log(`✅ 완료`);
  }
}

main().catch(console.error);
