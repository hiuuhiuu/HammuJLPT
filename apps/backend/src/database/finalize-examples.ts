import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const DATA: Record<string, { sentence: string, translation: string }[]> = {
  // Verbs & Basic Grammar
  '言う': [{ sentence: '「こんにちは」と言いました。', translation: '"안녕하세요"라고 말했습니다.' }],
  '有る': [{ sentence: '机の上にペンが有ります。', translation: '책상 위에 펜이 있습니다.' }],
  '居る': [{ sentence: '庭に犬が居ます。', translation: '마당에 개가 있습니다.' }],
  '出来る': [{ sentence: '日本語を話すことが出来ます。', translation: '일본어를 말할 수 있습니다.' }],
  '成る': [{ sentence: '将来、先生に成りたいです。', translation: '장래에 선생님이 되고 싶습니다.' }],
  '取る': [{ sentence: '塩を取ってください。', translation: '소금을 집어 주세요.' }],
  '上げる': [{ sentence: 'プレゼントを上げます。', translation: '선물을 줍니다.' }],
  '貰う': [{ sentence: '誕生日にお金をもらいました。', translation: '생일에 돈을 받았습니다.' }],
  '止まる': [{ sentence: '車が止まりました。', translation: '차가 멈췄습니다.' }],
  '弾く': [{ sentence: 'ピアノを弾くのが好きです。', translation: '피아노 치는 것을 좋아합니다.' }],
  '消す': [{ sentence: '電気を消してください。', translation: '불을 꺼 주세요.' }],
  '消える': [{ sentence: '電気が消えました。', translation: '불이 꺼졌습니다.' }],
  '見える': [{ sentence: '山が見えます。', translation: '산이 보입니다.' }],
  '見せる': [{ sentence: '写真を見せてください。', translation: '사진을 보여 주세요.' }],
  '違う': [{ sentence: 'それは答えが違います。', translation: '그것은 답이 틀립니다.' }],
  '為る': [{ sentence: '勉強を為る。', translation: '공부를 하다.' }],
  '出かける': [{ sentence: '九時に出かけます。', translation: '9시에 외출합니다.' }],
  '練習': [{ sentence: '毎日ピアノを練習します。', translation: '매일 피아노를 연습합니다.' }],

  // Numbers & Time
  '一': [{ sentence: 'リンゴを一箱買いました。', translation: '사과를 한 상자 샀습니다.' }],
  '百': [{ sentence: 'これは百円です。', translation: '이것은 100엔입니다.' }],
  '十': [{ sentence: '十人で行きます。', translation: '열 명이서 갑니다.' }],
  '三つ': [{ sentence: '三つください。', translation: '세 개 주세요.' }],
  '五つ': [{ sentence: '五つあります。', translation: '다섯 개 있습니다.' }],
  '七つ': [{ sentence: '七つ並べてください。', translation: '일곱 개 늘어놓아 주세요.' }],
  '八つ': [{ sentence: '八つ食べました。', translation: '여덟 개 먹었습니다.' }],
  '九つ': [{ sentence: '九つあります。', translation: '아홉 개 있습니다.' }],
  '１日': [{ sentence: '１ヶ月に１日休みます。', translation: '한 달에 하루 쉽니다.' }],
  '３日': [{ sentence: '３日かかります。', translation: '3일 걸립니다.' }],
  '４日': [{ sentence: '明後日は４日です。', translation: '모레는 4일입니다.' }],
  '５日': [{ sentence: '５日後に会いましょう。', translation: '5일 후에 만납시다.' }],
  '７日': [{ sentence: '来週の７日に出発します。', translation: '다음 주 7일에 출발합니다.' }],
  '８日': [{ sentence: '今日は８日ですね。', translation: '오늘은 8일이네요.' }],
  '１０日': [{ sentence: '１０日は休みです。', translation: '10일은 휴일입니다.' }],
  '２０日': [{ sentence: '今月の２０日にテストがあります。', translation: '이번 달 20일에 시험이 있습니다.' }],

  // Adjectives
  '良い': [{ sentence: '天気が良いです。', translation: '날씨가 좋습니다.' }],
  '悪い': [{ sentence: '気分が悪い。', translation: '기분이 나쁘다.' }],
  '大きい': [{ sentence: '大きい家ですね。', translation: '큰 집이네요.' }],
  '小さな': [{ sentence: '小さな庭があります。', translation: '작은 마당이 있습니다.' }],
  '甘い': [{ sentence: 'このケーキは甘いですね。', translation: '이 케이크는 다네요.' }],
  '辛い': [{ sentence: 'キムチは辛いです。', translation: '김치는 맵습니다.' }],
  '熱い': [{ sentence: 'コーヒーが熱いです。', translation: '커피가 뜨겁습니다.' }],
  '冷たい': [{ sentence: '冷たい水を飲みます。', translation: '차거운 물을 마십니다.' }],
  '忙しい': [{ sentence: '今日はとても忙しいです。', translation: '오늘은 매우 바쁩니다.' }],
  '綺麗': [{ sentence: '花が綺麗ですね。', translation: '꽃이 예쁘네요.' }],
  '丈夫': [{ sentence: '丈夫な靴が欲しいです。', translation: '튼튼한 신발을 갖고 싶습니다.' }],
  '不味い': [{ sentence: 'この料理は不味いです。', translation: '이 요리는 맛없습니다.' }],
  '喧嘩': [{ sentence: '友達と喧嘩しました。', translation: '친구와 싸웠습니다.' }],

  // Katakana & Loanwords
  'ギター': [{ sentence: 'ギターを弾くのが上手ですo', translation: '기타를 치는 것을 잘 합니다.' }],
  'レコード': [{ sentence: '古いレコードを聞きます。', translation: '오래된 레코드를 듣습니다.' }],
  'ストーブ': [{ sentence: 'ストーブをつけてください。', translation: '난로를 켜 주세요.' }],
  'エレベーター': [{ sentence: 'エレベーターで三階へ行きます。', translation: '엘리베이터로 3층에 갑니다.' }],
  'ポケット': [{ sentence: 'ポケットにハンカチがあります。', translation: '주머니에 손수건이 있습니다.' }],
  'スリッパ': [{ sentence: 'スリッパを履いてください。', translation: '슬리퍼를 신어 주세요.' }],
  'テープ': [{ sentence: 'テープで貼ってください。', translation: '테이프로 붙여 주세요.' }],
  'セーター': [{ sentence: '暖かいセーターを着ます。', translation: '따뜻한 스웨터를 입습니다.' }],
  'パーティー': [{ sentence: '明日の夜、パーティーがあります。', translation: '내일 밤 파티가 있습니다.' }],
  'ドア': [{ sentence: 'ドアを開けてください。', translation: '문을 열어 주세요.' }],
  'ノート': [{ sentence: 'ノートに漢字を書きます。', translation: '노트에 한자를 씁니다.' }],
  'トイレ': [{ sentence: 'トイレはどこですか。', translation: '화장실은 어디입니까?' }],
  'フィルム': [{ sentence: 'フィルムカメラで写真を撮ります。', translation: '필름 카메라로 사진을 찍습니다.' }],
  'キロ': [{ sentence: '学校まで２キロあります。', translation: '학교까지 2킬로미터 거리에 있습니다.' }],

  // People & Relations
  'お母さん': [{ sentence: 'お母さんは料理が上手です。', translation: '어머니는 요리를 잘 하십니다.' }],
  'お父さん': [{ sentence: 'お父さんは会社員です。', translation: '아버지는 회사원이십니다.' }],
  'お祖母さん': [{ sentence: 'お祖母さんは元気です。', translation: '할머니는 건강하십니다.' }],
  'お巡りさん': [{ sentence: 'お巡りさんに道を尋ねました。', translation: '경찰 아저씨(순경)에게 길을 물었습니다.' }],
  '外国人': [{ sentence: '外国人と友達になりました。', translation: '외국인과 친구가 되었습니다.' }],
  '留学生': [{ sentence: '日本から留学生が来ました。', translation: '일본에서 유학생이 왔습니다.' }],
  '両親': [{ sentence: '両親は韓国に住いています。', translation: '부모님은 한국에 살고 계십니다.' }],
  '女の子': [{ sentence: '女の子が遊んでいます。', translation: '여자아이가 놀고 있습니다.' }],
  '男の子': [{ sentence: '男の子が走っています。', translation: '남자아이가 달리고 있습니다.' }],

  // Environment & Objects
  '博物館': [{ sentence: '博物館で古い絵を見ました。', translation: '박물관에서 옛날 그림을 보았습니다.' }],
  '国境': [{ sentence: '国境を越えます。', translation: '국경을 넘습니다.' }],
  '自動車': [{ sentence: '白い自動車を買いました。', translation: '하얀 자동차를 샀습니다.' }],
  '台所': [{ sentence: '台所で夕飯を作ります。', translation: '부엌에서 저녁을 만듭니다.' }],
  '茶色': [{ sentence: '茶色の鞄を持っています。', translation: '갈색 가방을 가지고 있습니다.' }],
  '緑': [{ sentence: '緑が多い公園です。', translation: '녹음(초록)이 많은 공원입니다.' }],
  '豚肉': [{ sentence: '豚肉を食べます。', translation: '돼지고기를 먹습니다.' }],
  'お弁当': [{ sentence: 'お弁当を持ってピクニックへ行きます。', translation: '도시락을 지참하고 소풍을 갑니다.' }],
  'お酒': [{ sentence: 'お酒を飲みすぎないでください。', translation: '술을 너무 많이 마시지 마세요.' }],
  '入り口': [{ sentence: '入り口はこちらです。', translation: '입구는 이쪽입니다.' }],
  '出口': [{ sentence: '出口はどこですか。', translation: '출구는 어디입니까?' }],

  // Mixed expressions
  '下さい': [{ sentence: 'これを見せてください。', translation: '이것을 보여 주세요.' }],
  '何処': [{ sentence: '駅は何処ですか。', translation: '역은 어디입니까?' }],
  '如何して': [{ sentence: '如何して遅れたのですか。', translation: '어째서 늦었습니까?' }],
  '何故': [{ sentence: '何故、日本語を勉強しますか。', translation: '왜 일본어를 공부합니까?' }],
  '一寸': [{ sentence: '一寸待ってください。', translation: '잠깐만 기다려 주세요.' }],
  '然し': [{ sentence: '難しいですo然し、面白いです。', translation: '어렵습니다. 하지만 재미있습니다.' }],
  'それから': [{ sentence: '肉を焼きます。それから食べます。', translation: '고기를 굽습니다. 그리고(그러고 나서) 먹습니다.' }],
  'じゃあ': [{ sentence: 'じゃあ、また明日。', translation: '그럼(자), 또 봅시다.' }],
  '皆': [{ sentence: '皆さん、始めましょう。', translation: '여러분, 시작합시다.' }],
  '本当': [{ sentence: 'それは本当ですか。', translation: '그것은 정말입니까?' }],
  '沢山': [{ sentence: '沢山食べました。', translation: '많이 먹었습니다.' }],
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
