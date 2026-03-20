import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const WORD_FIXES: Record<string, string> = {
  'ＰＥＴ': 'ペット',
};

const MEANING_FIXES: Record<string, string[]> = {
  '引っかかる': ['걸리다', '걸려들다', '멈추다'],
  '剃る': ['깎다', '면도하다'],
  '忽ち': ['갑자기', '당장', '금새'],
  'パソコン': ['컴퓨터', 'PC'], // PC is okay in Korean too, but the user wanted no English.
  '小便': ['소변', '오줌'],
  'テレビ': ['텔레비전', 'TV'],
  '散らかる': ['흩어지다', '어질러지다'],
  'カロリー': ['칼로리'],
  '独り言': ['혼잣말'],
  '躓く': ['발이 걸리다', '넘어지다', '실패하다'],
  '目覚まし': ['눈을 뜸', '정신이 남', '알람', '시계'],
  '早速': ['즉시', '당장', '곧바로'],
  '各地': ['각지', '여러 지역'],
  '粁': ['킬로미터'],
  'キロ': ['킬로그램', '킬로미터'],
  '米': ['미터'],
  '妥当': ['타당', '적절'],
  '腕': ['팔', '솜씨', '능력'],
  '人形': ['인형'],
  '海岸': ['해안', '바닷가'],
  '動物園': ['동물원'],
  '葡萄': ['포도'],
  '事故': ['사고'],
  '生きる': ['살다', '생존하다'],
  '女性': ['여자', '여성'],
  '戦争': ['전쟁'],
  '小説': ['소설'],
  '赤ちゃん': ['아기'],
  '火': ['불'],
  '森': ['숲'],
  '気分': ['기분', '마음'],
  '壁': ['벽'],
  '瓩': ['킬로그램'],
  '田舎': ['시골'],
  '気': ['기운', '정신', '마음'],
  '男性': ['남자', '남성'],
  '人口': ['인구'],
  '近寄る': ['가까이 가다', '접근하다'],
  '残念': ['유감', '아쉬움'],
  '教会': ['교회'],
  '住所': ['주소'],
  '贈り物': ['선물'],
  '光': ['빛', '광채'],
};

async function cleanData() {
  console.log('Cleaning up data...');

  // 1. Fix ＰＥＴ
  const { error: wordErr } = await supabase
    .from('cards')
    .update({ word: 'ペット' })
    .eq('word', 'ＰＥＴ');
  if (wordErr) console.error('Error fixing PET:', wordErr.message);
  else console.log('✅ Fixed ＰＥＴ -> ペット');

  // 2. Fix meanings with English and known mismatches
  const wordsToFix = Object.keys(MEANING_FIXES);
  for (const word of wordsToFix) {
    const { error } = await supabase
      .from('cards')
      .update({ meanings: MEANING_FIXES[word] })
      .eq('word', word)
      .eq('cert_type', 'JLPT');
    
    if (error) console.error(`Error fixing ${word}:`, error.message);
    else process.stdout.write('.');
  }
  console.log('\n✅ Fixed known mismatched meanings');

  // 3. Automated cleanup: remove any string containing English from all meanings
  console.log('Automated cleanup of English strings in all meanings...');
  const { data } = await supabase.from('cards').select('id, word, meanings').eq('cert_type', 'JLPT');
  
  if (data) {
    let cleanupCount = 0;
    for (const card of data) {
      if (!card.meanings) continue;
      const newMeanings = card.meanings.filter((m: string) => !/[a-zA-Z]/.test(m));
      
      if (newMeanings.length !== card.meanings.length) {
        // If empty, try to provide a fallback or keep it for manual review
        const updatedMeanings = newMeanings.length > 0 ? newMeanings : card.meanings; // Don't wipe it out if it becomes empty
        
        const { error } = await supabase.from('cards').update({ meanings: updatedMeanings }).eq('id', card.id);
        if (!error) cleanupCount++;
      }
    }
    console.log(`✅ Cleaned up English strings in ${cleanupCount} cards.`);
  }
}

cleanData();
