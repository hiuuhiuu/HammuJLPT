import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  const { data, error } = await supabase
    .from('cards')
    .select('id, word, readings, meanings, word_type')
    .eq('cert_level', 'N4');

  if (error) { console.error(error); return; }
  const cards = data ?? [];

  // 1. 단어(word)가 영문으로만 이루어진 것
  const englishWord = cards.filter(c => /^[A-Za-z]+$/.test(c.word));
  console.log(`\n[영문 단어 (카타카나여야 할 것)] ${englishWord.length}개:`);
  for (const c of englishWord) {
    console.log(`  id=${c.id} | word="${c.word}" | readings=${JSON.stringify(c.readings)} | meanings=${JSON.stringify(c.meanings)}`);
  }

  // 2. meanings가 뜻과 매칭되지 않을 것 같은 것 (의미가 1글자 이하이거나 비어있는 것)
  const emptyMeaning = cards.filter(c => !c.meanings || c.meanings.length === 0 || c.meanings.every((m: string) => m.trim().length <= 1));
  console.log(`\n[의미 없거나 너무 짧은 것] ${emptyMeaning.length}개:`);
  for (const c of emptyMeaning) {
    console.log(`  id=${c.id} | word="${c.word}" | meanings=${JSON.stringify(c.meanings)}`);
  }

  // 3. meanings에 영어가 섞인 것
  const engMeaning = cards.filter(c => c.meanings?.some((m: string) => /^[a-zA-Z]{3,}/.test(m)));
  console.log(`\n[의미에 영어 잔존] ${engMeaning.length}개:`);
  for (const c of engMeaning) {
    console.log(`  id=${c.id} | word="${c.word}" | meanings=${JSON.stringify(c.meanings)}`);
  }

  // 4. ああ / アア 계열 (감탄사 등 의심되는 것)
  const aaLike = cards.filter(c => /^[ああアア]/.test(c.word));
  console.log(`\n[ああ/アア 계열] ${aaLike.length}개:`);
  for (const c of aaLike) {
    console.log(`  id=${c.id} | word="${c.word}" | readings=${JSON.stringify(c.readings)} | meanings=${JSON.stringify(c.meanings)}`);
  }
}

main().catch(console.error);
