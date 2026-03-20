import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  for (const lv of ['N2', 'N1']) {
    const { data } = await supabase.from('cards').select('word, meanings').eq('cert_level', lv);
    const eng = (data ?? []).filter(c => c.meanings?.some((m: string) => /^[a-zA-Z]{3,}/.test(m)));
    console.log(`\n${lv} 영어 잔존 (${eng.length}개):`);
    for (const c of eng) console.log(`  ${c.word}: ${JSON.stringify(c.meanings)}`);
  }
}
main().catch(console.error);
