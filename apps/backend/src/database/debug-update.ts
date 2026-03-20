import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';

dotenv.config({ path: path.join(__dirname, '../../.env') });
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

async function check() {
  const { data, error } = await supabase.from('cards').select('*').eq('word', 'かも知れない');
  console.log("DB value:", data![0].meanings);

  const mapPath = '/tmp/eng_to_ko.json';
  const engToKoMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'));

  const newMeanings = data![0].meanings.map((m: string) => {
    const key = m.trim();
    if (/[a-zA-Z]/.test(key) && engToKoMap[key]) {
      return engToKoMap[key];
    }
    return m;
  });

  console.log("New value:", newMeanings);

  const { error: updateError } = await supabase
    .from('cards')
    .update({ meanings: newMeanings })
    .eq('id', data![0].id);

  console.log("Update Error:", updateError);

  const { data: updated } = await supabase.from('cards').select('*').eq('word', 'かも知れない');
  console.log("Updated DB value:", updated![0].meanings);
}

check();
