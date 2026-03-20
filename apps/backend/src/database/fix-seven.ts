import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  // N5에서 영어 의미가 남아있는 카드 확인
  const { data: remaining, error: err1 } = await supabase
    .from('cards')
    .select('id, word, meanings')
    .eq('cert_level', 'N5');

  if (err1) { console.error(err1); return; }

  const englishCards = (remaining || []).filter(c =>
    c.meanings && c.meanings.some((m: string) => /^[a-zA-Z]/.test(m))
  );

  console.log(`\nN5 영어 잔존 카드 (${englishCards.length}개):`);
  for (const c of englishCards) {
    console.log(`  ${c.word}: ${JSON.stringify(c.meanings)} → ID: ${c.id}`);
  }

  // 수정 목록 (완전 영어 의미만 대상)
  const fixes: Record<string, string[]> = {
    '5d0ce7c2-71d1-464c-a9de-123766c2e3b8': ['일곱', '7'],                      // 七
    '42eb2376-d9fc-4eab-acd4-e8aa4d452e63': ['하다', '나르다', '운반하다'],     // 為る (to do)
  };

  for (const [id, meanings] of Object.entries(fixes)) {
    const card = (remaining || []).find(c => c.id === id);
    if (!card) { console.log(`  ℹ️ ID ${id} 는 이미 수정된 것 같음`); continue; }
    console.log(`\n수정: ${card.word} [${card.meanings}] → [${meanings}]`);
    const { error } = await supabase.from('cards').update({ meanings }).eq('id', id);
    if (error) console.error('수정 실패:', error);
    else console.log(`✅ 완료`);
  }
}

main().catch(console.error);
