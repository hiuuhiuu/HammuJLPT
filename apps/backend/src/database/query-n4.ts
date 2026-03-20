import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  const { data, error } = await supabase
    .from('cards')
    .select('id, word, readings, meanings')
    .eq('cert_level', 'N4')
    .order('word');

  if (error) { console.error(error); return; }

  // 영어 의미가 포함된 카드 필터링
  const needsFix = (data || []).filter(c =>
    c.meanings && c.meanings.some((m: string) => /^[a-zA-Z]/.test(m) && m.length > 2)
  );

  console.log(`N4 전체: ${data?.length}개`);
  console.log(`영어 의미 포함: ${needsFix.length}개\n`);

  for (const c of needsFix) {
    console.log(`ID: ${c.id} | ${c.word} [${(c.readings||[]).join(',')}] | ${JSON.stringify(c.meanings)}`);
  }
}

main().catch(console.error);
