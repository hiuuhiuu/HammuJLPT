import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const level = process.argv[2] ?? 'N4';

async function dump() {
  const { data, error } = await supabase
    .from('cards')
    .select('id, word, readings, meanings, word_type, cert_level')
    .eq('cert_level', level)
    .eq('cert_type', 'JLPT')
    .order('word_type')
    .order('word');

  if (error) { console.error(error); return; }

  const out = `/tmp/dump_${level}.json`;
  fs.writeFileSync(out, JSON.stringify(data, null, 2), 'utf-8');
  console.log(`Wrote ${data?.length} cards to ${out}`);
}
dump();
