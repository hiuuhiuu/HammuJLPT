import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  const PAGE = 1000;
  let from = 0;
  let all: any[] = [];

  while (true) {
    const { data, error } = await supabase
      .from('cards')
      .select('id, word, readings, meanings, cert_level')
      .order('cert_level', { ascending: true })
      .order('word', { ascending: true })
      .range(from, from + PAGE - 1);

    if (error) { console.error(error); break; }
    if (!data || data.length === 0) break;

    all = all.concat(data);
    console.log(`${from + data.length} / 전체 로드 중...`);
    if (data.length < PAGE) break;
    from += PAGE;
  }

  const out = path.join(__dirname, 'all-cards-dump.json');
  fs.writeFileSync(out, JSON.stringify(all, null, 2), 'utf-8');
  console.log(`\n총 ${all.length}개 저장 → ${out}`);
}

main().catch(console.error);
