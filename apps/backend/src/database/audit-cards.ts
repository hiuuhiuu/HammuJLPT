import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

async function auditCards() {
  console.log('Auditing cards for English words in Japanese field...');

  const { data, error } = await supabase
    .from('cards')
    .select('id, word, readings, meanings, cert_level')
    .or('word.ilike.%a%,word.ilike.%b%,word.ilike.%c%,word.ilike.%d%,word.ilike.%e%,word.ilike.%f%,word.ilike.%g%,word.ilike.%h%,word.ilike.%i%,word.ilike.%j%,word.ilike.%k%,word.ilike.%l%,word.ilike.%m%,word.ilike.%n%,word.ilike.%o%,word.ilike.%p%,word.ilike.%q%,word.ilike.%r%,word.ilike.%s%,word.ilike.%t%,word.ilike.%u%,word.ilike.%v%,word.ilike.%w%,word.ilike.%x%,word.ilike.%y%,word.ilike.%z%');

  if (error) {
    console.error('Error fetching cards:', error.message);
    return;
  }

  if (!data || data.length === 0) {
    console.log('No cards with English characters found.');
    return;
  }

  console.log(`Found ${data.length} cards with English characters in "word":`);
  data.forEach((c) => {
    console.log(` - [${c.cert_level}] "${c.word}" : ${JSON.stringify(c.meanings)} (Reading: ${JSON.stringify(c.readings)})`);
  });
}

auditCards();
