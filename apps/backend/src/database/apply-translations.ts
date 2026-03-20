import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';

dotenv.config({ path: path.join(__dirname, '../../.env') });
const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

async function updateMeaningsFromMap() {
  const mapPath = '/tmp/eng_to_ko.json';
  if (!fs.existsSync(mapPath)) {
    console.error(`Map not found at ${mapPath}`);
    return;
  }

  const engToKoMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
  console.log(`Loaded ${Object.keys(engToKoMap).length} translations.`);

  let totalFixed = 0;
  let totalFailed = 0;

  const pageSize = 1000;
  let offset = 0;

  console.log(`\nProcessing DB with pagination...`);

  while (true) {
    const { data: cards, error: fetchError } = await supabase
      .from('cards')
      .select('id, word, meanings')
      .eq('cert_type', 'JLPT')
      .range(offset, offset + pageSize - 1);

    if (fetchError || !cards) {
      console.error(`Error fetching page at offset ${offset}:`, fetchError);
      break;
    }

    const cardsToUpdate = cards.filter((c) => {
      const meanings = c.meanings || [];
      return meanings.some((m: string) => /[a-zA-Z]/.test(m));
    });

    for (const card of cardsToUpdate) {
      const newMeanings = card.meanings.map((m: string) => {
        const key = m.trim();
        // Remove trailing commas, colons or spaces if needed 
        // But the exact key was fetched so it should match.
        if (/[a-zA-Z]/.test(key) && engToKoMap[key]) {
          // If translation is same as original or still has english, let it be mapped if it's better
          return engToKoMap[key];
        } else if (/[a-zA-Z]/.test(key)) {
          return key;
        }
        return m;
      });

      // Avoid duplicates
      const uniqueNewMeanings = [...new Set(newMeanings)];

      const { error: updateError } = await supabase
        .from('cards')
        .update({ meanings: uniqueNewMeanings })
        .eq('id', card.id);

      if (updateError) {
        process.stdout.write('x');
        totalFailed++;
      } else {
        process.stdout.write('.');
        totalFixed++;
      }
    }

    if (cards.length < pageSize) break;
    offset += pageSize;
  }

  console.log(`\n✅ 완료: ${totalFixed}개 수정, ${totalFailed}개 실패`);
}

updateMeaningsFromMap();
