
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

async function findEmpty() {
  const { data } = await supabase.from('cards').select('id, word, readings, meanings, examples');
  if (!data) return;
  const empty = data.filter(c => !c.examples || (Array.isArray(c.examples) && c.examples.length === 0));
  console.log('---START_WORDS---');
  empty.forEach(c => console.log(c.word));
  console.log('---END_WORDS---');
}

findEmpty();
