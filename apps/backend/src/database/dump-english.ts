import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';

dotenv.config({ path: path.join(__dirname, '../../.env') });
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

async function dumpAllEnglishStrings() {
  const pageSize = 1000;
  let offset = 0;
  const englishStrings = new Set<string>();

  while (true) {
    const { data: cards, error } = await supabase
      .from('cards')
      .select('meanings')
      .eq('cert_type', 'JLPT')
      .range(offset, offset + pageSize - 1);

    if (error || !cards) {
      console.error(error);
      break;
    }

    cards.forEach(c => {
      const meanings = c.meanings || [];
      meanings.forEach((m: string) => {
        if (/[a-zA-Z]/.test(m)) {
          englishStrings.add(m.trim());
        }
      });
    });

    if (cards.length < pageSize) break;
    offset += pageSize;
  }

  const result = Array.from(englishStrings).sort();
  fs.writeFileSync('/tmp/all_english_strings.json', JSON.stringify(result, null, 2));
  console.log(`Saved ${result.length} English strings to /tmp/all_english_strings.json`);
}

dumpAllEnglishStrings();
