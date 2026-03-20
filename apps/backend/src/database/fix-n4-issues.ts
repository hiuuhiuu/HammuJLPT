import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const fixes = [
  {
    id: '45afbf4b-c7ce-412e-be15-70a883f28ea8',
    word: 'ああ',
    old: ['모자', '사람', '인'],
    new: ['아~', '맞아', '그렇구나', '저런'],
    note: '감탄사 — 뜻이 "모자/사람/인"으로 완전히 잘못 매칭됨',
  },
  {
    id: '121c6c1e-9ff1-4dbd-8a5b-192e13dfadaa',
    word: 'あんな',
    old: ['모자'],
    new: ['저런', '그런', '그와 같은'],
    note: '지시형용사 — 뜻이 "모자"로 완전히 잘못 매칭됨',
  },
  {
    id: '74adb6ab-344d-4d4c-a3b2-ec3a53bfdc21',
    word: '下着',
    old: ['귀', '팔', '옷'],
    new: ['속옷', '내의', '언더웨어'],
    note: '속옷 — 뜻이 "귀/팔/옷"으로 완전히 잘못 매칭됨',
  },
  {
    id: 'c4d26062-aa1e-4106-a639-9f509d84c65b',
    word: '再来週',
    old: ['주'],
    new: ['다다음 주', '모레 다음 주'],
    note: '의미가 너무 짧음',
  },
  {
    id: 'd312f81f-667c-409e-96c9-c2816a3bc117',
    word: '再来月',
    old: ['달', '월'],
    new: ['다다음 달', '두 달 뒤'],
    note: '의미가 너무 짧음',
  },
];

async function main() {
  console.log('\nN4 오류 카드 수정 시작\n' + '─'.repeat(50));

  for (const fix of fixes) {
    const { error } = await supabase
      .from('cards')
      .update({ meanings: fix.new })
      .eq('id', fix.id);

    if (error) {
      console.log(`❌ ${fix.word}: ${error.message}`);
    } else {
      console.log(`✅ ${fix.word}`);
      console.log(`   (${fix.note})`);
      console.log(`   ${JSON.stringify(fix.old)} → ${JSON.stringify(fix.new)}`);
    }
  }

  console.log('\n' + '─'.repeat(50));
  console.log('완료\n');
}

main().catch(console.error);
