
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

async function check() {
  const { count: totalCards } = await supabase.from('cards').select('*', { count: 'exact', head: true });
  
  const { count: cardsWithExamples } = await supabase
    .from('cards')
    .select('*', { count: 'exact', head: true })
    .not('examples', 'is', null);

  const { count: cardsMissingExampleAudio } = await supabase
    .from('cards')
    .select('*', { count: 'exact', head: true })
    .not('examples', 'is', null)
    .is('example_audio_url', null);

  const { count: cardsMissingWordAudio } = await supabase
    .from('cards')
    .select('*', { count: 'exact', head: true })
    .is('audio_url', null);

  const { data: cards, error } = await supabase
    .from('cards')
    .select('id, examples');

  let emptyExCount = 0;
  if (cards) {
    for (const card of cards) {
      if (!card.examples || (Array.isArray(card.examples) && card.examples.length === 0)) {
        emptyExCount++;
      }
    }
  }

  console.log('--- Database Status ---');
  console.log(`Total Cards: ${totalCards}`);
  console.log(`Cards with Examples (non-empty): ${totalCards! - emptyExCount}`);
  console.log(`Cards Missing Examples (either null or []): ${emptyExCount}`);
  console.log(`Cards Missing Example Audio: ${cardsMissingExampleAudio}`);
  console.log(`Cards Missing Word Audio: ${cardsMissingWordAudio}`);
  
  const levels = ['N5', 'N4', 'N3', 'N2', 'N1'];
  for (const level of levels) {
    const { count: missingEx } = await supabase
      .from('cards')
      .select('*', { count: 'exact', head: true })
      .eq('cert_level', level)
      .is('examples', null);
    console.log(`${level} missing examples: ${missingEx}`);
  }
}

check().catch(console.error);
