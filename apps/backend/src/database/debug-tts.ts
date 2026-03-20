import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

async function check() {
  const { data } = await supabase
    .from('cards')
    .select('id, word, readings, audio_url')
    .or('word.eq.十日,readings.cs.{"とおか"}');

  console.log('--- FOUND CARDS ---');
  console.log(JSON.stringify(data, null, 2));
}

check();
