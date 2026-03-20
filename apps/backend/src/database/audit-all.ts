import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

async function auditAll() {
  console.log('Auditing ALL JLPT cards...');
  const { data, error } = await supabase
    .from('cards')
    .select('id, word, readings, meanings, cert_level')
    .eq('cert_type', 'JLPT');

  if (error) {
    console.error(error);
    return;
  }

  const englishWords = data?.filter(c => /[a-zA-Z\uFF21-\uFF3A\uFF41-\uFF5A]/.test(c.word)) || [];
  console.log(`- English-containing words: ${englishWords.length}`);
  englishWords.forEach(c => console.log(`  [${c.cert_level}] ${c.word} : ${c.meanings}`));

  const englishMeanings = data?.filter(c => {
    return c.meanings && c.meanings.some((m: string) => /[a-zA-Z]/.test(m));
  }) || [];
  console.log(`- English-containing meanings: ${englishMeanings.length}`);
  englishMeanings.forEach(c => console.log(`  [${c.cert_level}] ${c.word} : ${c.meanings}`));

  const strangeMeanings = data?.filter(c => {
    // Check if meanings are mostly English or something else
    // Or if readings are missing
    return !c.readings || c.readings.length === 0 || !c.meanings || c.meanings.length === 0;
  }) || [];
  console.log(`Incomplete cards: ${strangeMeanings.length}`);

  // Check for specific words like PET
  const pets = data?.filter(c => c.word.toUpperCase().includes('PET')) || [];
  console.log(`PET-related: ${pets.length}`);
  pets.forEach(c => console.log(`- [${c.cert_level}] ${c.word} : ${c.meanings}`));
}

auditAll();
