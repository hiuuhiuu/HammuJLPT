import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const DATA: Record<string, { sentence: string, translation: string }[]> = {
  // Verbs & Actions
  '仲直り': [{ sentence: '友達と仲直りしました。', translation: '친구와 화해했습니다.' }],
  '塞ぐ': [{ sentence: '耳を塞いでください。', translation: '귀를 막아 주세요.' }],
  '混ぜる': [{ sentence: '卵と砂糖を混ぜます。', translation: '계란과 설탕을 섞습니다.' }],
  '巻く': [{ sentence: '首にスカーフを巻きます。', translation: '목에 스카프를 감습니다.' }],
  '剃る': [{ sentence: 'ひげを剃ります。', translation: '수염을 깎습니다(면도합니다).' }],
  '囁く': [{ sentence: '耳元で囁きました。', translation: '귓가에 속삭였습니다.' }],
  '崩す': [{ sentence: '千円札を崩してください。', translation: '천 엔권을 (잔돈으로) 바꿔 주세요.' }],
  '怒鳴る': [{ sentence: '大きな声で怒鳴りました。', translation: '큰 소리로 고함쳤습니다.' }],
  '擦る': [{ sentence: '目を擦ってはいけません。', translation: '눈을 비비면 안 됩니다.' }],
  '可愛がる': [{ sentence: '妹を可愛がっています。', translation: '여동생을 귀여워하고 있습니다.' }],
  '縫う': [{ sentence: 'ボタンを縫い付けます。', translation: '단추를 꿰맵니다.' }],
  '傾く': [{ sentence: '日が西に傾きました。', translation: '해가 서쪽으로 기울었습니다.' }],
  '嗅ぐ': [{ sentence: '花の匂いを嗅ぎます。', translation: '꽃 향기를 맡습니다.' }],
  '曲げる': [{ sentence: '膝を曲げてください。', translation: '무릎을 굽히세요.' }],
  '躓く': [{ sentence: '石に躓いて転びました。', translation: '돌에 걸려 넘어졌습니다.' }],
  '敬う': [{ sentence: 'お年寄りを敬いましょう。', translation: '어르신을 공경합시다.' }],
  '言い出す': [{ sentence: '彼が最初に言い出しました。', translation: '그가 가장 먼저 말을 꺼냈습니다.' }],

  // Adjectives & States
  '物凄い': [{ sentence: '物凄い音がしました。', translation: '엄청난(무시무시한) 소리가 났습니다.' }],
  '偉い': [{ sentence: '彼は偉い学者です。', translation: '그는 훌륭한 학자입니다.' }],
  '大人しい': [{ sentence: '彼女は大人しい性格です。', translation: '그녀는 얌전한 성격입니다.' }],
  '申し訳ない': [{ sentence: '遅れて申し訳ないです。', translation: '늦어서 죄송합니다.' }],
  '思いがけない': [{ sentence: '思いがけないプレゼントをもらいました。', translation: '생각지도 못한 선물을 받았습니다.' }],
  '意地悪': [{ sentence: '意地悪なことを言わないでください。', translation: '짓궂은 말을 하지 마세요.' }],
  '図々しい': [{ sentence: '彼は図々しい態度を取りました。', translation: '그는 뻔뻔한 태도를 취했습니다.' }],
  '生意気': [{ sentence: '生意気な口を利いてはいけません。', translation: '건방진 말을 해서는 안 됩니다.' }],
  '甘い': [{ sentence: '甘いお菓子が好きです。', translation: '단 과자를 좋아합니다.' }],
  '弱い': [{ sentence: 'お酒に弱いです。', translation: '술에 약합니다.' }],
  '薄い': [{ sentence: 'この本は薄いですね。', translation: '이 책은 얇네요.' }],
  '厚い': [{ sentence: 'この肉は厚いです。', translation: '이 고기는 두껍습니다.' }],
  '太い': [{ sentence: '太いマジックで書いてください。', translation: '굵은 매직으로 써 주세요.' }],
  '低い': [{ sentence: '声が低いです。', translation: '목소리가 낮습니다.' }],
  '細い': [{ sentence: '道が細いです。', translation: '길이 좁습니다(가늡니다).' }],
  '丸い': [{ sentence: '月が丸いです。', translation: '달이 둥급니다.' }],
  '汚い': [{ sentence: '手が汚いです。', translation: '손이 더럽습니다.' }],
  '危ない': [{ sentence: '危ないですから離れてください。', translation: '위험하니까 떨어져 주세요.' }],
  '詰らない': [{ sentence: 'この本は詰らないです。', translation: '이 책은 재미없습니다.' }],
  '不味い': [{ sentence: 'このスープは不味いです。', translation: '이 수프는 맛없습니다.' }],

  // Numbers & Objects
  '百': [{ sentence: '百まで数えてください。', translation: '100까지 세어 주세요.' }],
  '十': [{ sentence: '十円玉があります。', translation: '십 엔 동전이 있습니다.' }],
  '二つ': [{ sentence: '二つください。', translation: '두 개 주세요.' }],
  '三つ': [{ sentence: '三つあります。', translation: '세 개 있습니다.' }],
  '四つ': [{ sentence: '四つ並べてください。', translation: '네 개 늘어놓아 주세요.' }],
  '六つ': [{ sentence: '六つ買いました。', translation: '여섯 개 샀습니다.' }],
  '二': [{ sentence: '二番目の角を曲がります。', translation: '두 번째 모퉁이를 돕니다.' }],
  '千': [{ sentence: '千羽鶴を折ります。', translation: '종이학 천 마리를 접습니다.' }],
  '万': [{ sentence: '一万人が参加しました。', translation: '만 명이 참가했습니다.' }],

  // Common Nouns
  '歌': [{ sentence: '好きな歌を歌います。', translation: '좋아하는 노래를 부릅니다.' }],
  '入学': [{ sentence: '大学に入学しました。', translation: '대학교에 입학했습니다.' }],
  '寄付': [{ sentence: '赤十字に寄付しました。', translation: '적십자에 기부했습니다.' }],
  '金属': [{ sentence: 'これは金属で作られています。', translation: '이것은 금속으로 만들어져 있습니다.' }],
  '国境': [{ sentence: '車で国境を越えました。', translation: '차로 국경을 넘었습니다.' }],
  '集団': [{ sentence: '集団で行動します。', translation: '집단으로 행동합니다.' }],
  '鎖': [{ sentence: '鎖で繋いであります。', translation: '쇠사슬로 묶여 있습니다.' }],
  '紅茶': [{ sentence: '温かい紅茶を飲みます。', translation: '따뜻한 홍차를 마십니다.' }],
  '自動車': [{ sentence: '新しい自動車を買いたいです。', translation: '새 자동차를 사고 싶습니다.' }],
  '外国人': [{ sentence: '外国人と話をしました。', translation: '외국인과 이야기를 했습니다.' }],
  '豚肉': [{ sentence: '晩御飯は豚肉のカレーです。', translation: '저녁은 돼지고기 카레입니다.' }],
  'お風呂': [{ sentence: 'お風呂に入ってリラックスします。', translation: '목욕을 하고 긴장을 풉니다.' }],
  '朝ごはん': [{ sentence: '毎朝、朝ごはんを食べます。', translation: '매일 아침 아침밥을 먹습니다.' }],
  'お菓子': [{ sentence: '子供にお菓子をあげました。', translation: '아이에게 과자를 주었습니다.' }],
  '夕飯': [{ sentence: '夕飯を一緒に食べましょう。', translation: '저녁을 함께 먹읍시다.' }],
  '晩御飯': [{ sentence: '晩御飯は何ですか。', translation: '저녁밥은 무엇입니까?' }],
  '昼ご飯': [{ sentence: 'お昼ご飯にラーメンを食べました。', translation: '점심으로 라면을 먹었습니다.' }],
  '醤油': [{ sentence: '醤油を少し入れてください。', translation: '간장을 조금 넣어 주세요.' }],
  '門': [{ sentence: '門を開けてください。', translation: '문을 열어 주세요.' }],
  'お皿': [{ sentence: 'お皿を洗ってください。', translation: '접시를 닦아 주세요.' }],

  // Grammar & Others
  '下さい': [{ sentence: 'メニューを見せてください。', translation: '메뉴를 보여 주세요.' }],
  '又': [{ sentence: '又、会いましょう。', translation: '또 만납시다.' }],
  'より': [{ sentence: 'これよりあっちの方がいいです。', translation: '이것보다 저쪽이 더 좋습니다.' }],
  '何時も': [{ sentence: '何時もありがとうございます。', translation: '항상 감사합니다.' }],
  '如何して': [{ sentence: '如何して怒っているのですか。', translation: '어째서 화가 나 있습니까?' }],
  '初めて': [{ sentence: '日本は初めてですか。', translation: '일본은 처음입니까?' }],
  '一寸': [{ sentence: '一寸失礼します。', translation: '잠깐만 실례하겠습니다.' }],
  '迚も': [{ sentence: '今日は迚も暑いですね。', translation: '오늘은 매우 덥네요.' }],
  '其れ': [{ sentence: '其れは何ですか。', translation: '그것은 무엇입니까?' }],
  '店': [{ sentence: 'この店は人気があります。', translation: '이 가게는 인기가 있습니다.' }],
  '丁度': [{ sentence: '丁度いい時間です。', translation: '딱 좋은 시간입니다.' }],
  '易しい': [{ sentence: 'このテストは易しいです。', translation: '이 시험은 쉽습니다.' }],
  '多い': [{ sentence: '人が多い場所は苦手です。', translation: '사람이 많은 장소는 거북합니다.' }],
  '毎日': [{ sentence: '毎日日本語を勉強します。', translation: '매일 일본어를 공부합니다.' }],
  'ゆっくり': [{ sentence: 'ゆっくり話してください。', translation: '천천히 말해 주세요.' }],
  'さあ': [{ sentence: 'さあ、行きましょう。', translation: '자, 갑시다.' }],
};

async function main() {
  const words = Object.keys(DATA);
  console.log(`Updating ${words.length} items...`);
  
  for (const word of words) {
    const examples = DATA[word];
    const { error } = await supabase
      .from('cards')
      .update({ examples })
      .eq('word', word)
      .eq('cert_type', 'JLPT');

    if (error) {
      console.error(`Error updating ${word}:`, error.message);
    } else {
      process.stdout.write('.');
    }
  }
  console.log('\nDone!');
}

main();
