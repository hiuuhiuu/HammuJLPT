import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const EXAMPLES_MAP: Record<string, { sentence: string, translation: string }[]> = {
  '赤': [{ sentence: '赤いりんごは甘いです。', translation: '빨간 사과는 답니다.' }],
  '問題': [{ sentence: 'この問題は難しいです。', translation: '이 문제는 어렵습니다.' }],
  '川': [{ sentence: '川で魚を釣ります。', translation: '강에서 물고기를 낚습니다.' }],
  '病기': [{ sentence: '病気で学校を休みました。', translation: '병(아파서)으로 학교를 쉬었습니다.' }], // typo in word list was '病気'
  '結婚': [{ sentence: '兄は去年結婚しました。', translation: '형은 작년에 결혼했습니다.' }],
  '傘': [{ sentence: '雨が降っているので傘をさします。', translation: '비가 오고 있어서 우산을 씁니다.' }],
  '時計': [{ sentence: '壁に時計があります。', translation: '벽에 시계가 있습니다.' }],
  '窓': [{ sentence: '窓を開けてください。', translation: '창문을 열어 주세요.' }],
  '動物': [{ sentence: '私は動物園が好きです。', translation: '저는 동물원을 좋아합니다.' }],
  '声': [{ sentence: '彼女はきれいな声で歌います。', translation: '그녀는 예쁜 목소리로 노래합니다.' }],
  // ... more to be added or generated
};

// Common mapping for many basic words
const AUTOMATIC_EXAMPLES: Record<string, { sentence: string, translation: string }[]> = {
  '机': [{ sentence: '机の上に本があります。', translation: '책상 위에 책이 있습니다.' }],
  '夜': [{ sentence: '夜は早く寝ます。', translation: '밤에는 일찍 잡니다.' }],
  '鍵': [{ sentence: '鍵をなくしました。', translation: '열쇠를 잃어버렸습니다.' }],
  '船': [{ sentence: '船で海を渡ります。', translation: '배로 바다를 건넙니다.' }],
  '猿': [{ sentence: '猿が木に登っています。', translation: '원숭이가 나무에 올라가고 있습니다.' }],
  '一番': [{ sentence: '一番好きな食べ物は何ですか。', translation: '가장 좋아하는 음식은 무엇입니까?' }],
  '散歩': [{ sentence: '公園を散歩します。', translation: '공원을 산책합니다.' }],
  '椅子': [{ sentence: '椅子に座ってください。', translation: '의자에 앉아 주세요.' }],
  '風呂': [{ sentence: 'お風呂に入ります。', translation: '목욕을 합니다.' }],
  '音': [{ sentence: '隣の部屋から音がします。', translation: '옆방에서 소리가 납니다.' }],
  '正直': [{ sentence: '彼は正直な人です。', translation: '그는 정직한 사람입니다.' }],
  '皿': [{ sentence: '皿を洗います。', translation: '접시를 닦습니다.' }],
  '海': [{ sentence: '夏休みに海へ行きます。', translation: '여름 휴가에 바다에 갑니다.' }],
  '村': [{ sentence: '私の村は静かです。', translation: '우리 마을은 조용합니다.' }],
  '橋': [{ sentence: '大きい橋を渡ります。', translation: '큰 다리를 건넙니다.' }],
  '紙': [{ sentence: '紙に名前を書いてください。', translation: '종이에 이름을 써 주세요.' }],
  '切符': [{ sentence: '駅で切符を買います。', translation: '역에서 표를 삽니다.' }],
  '鉛筆': [{ sentence: '鉛筆で手紙を書きます。', translation: '연필로 편지를 씁니다.' }],
  '塩': [{ sentence: '塩を取ってください。', translation: '소금을 집어 주세요.' }],
  '砂糖': [{ sentence: 'コーヒーに砂糖を入れます。', translation: '커피에 설탕을 넣습니다.' }],
  '教室': [{ sentence: '教室に学生がいます。', translation: '교실에 학생이 있습니다.' }],
  '切手': [{ sentence: '手紙に切手を貼ります。', translation: '편지에 우표를 붙입니다.' }],
  '電気': [{ sentence: '電気を消してください。', translation: '전등을 꺼 주세요.' }],
  '家庭': [{ sentence: '幸せな家庭を築きたいです。', translation: '행복한 가정을 꾸리고 싶습니다.' }],
  '玄関': [{ sentence: '玄関で靴を脱ぎます。', translation: '현관에서 신발을 벗습니다.' }],
  '喫茶店': [{ sentence: '喫茶店でコーヒーを飲みます。', translation: '찻집에서 커피를 마십니다.' }],
  '映画館': [{ sentence: '映画館で新しい映画を見ました。', translation: '영화관에서 새 영화를 봤습니다.' }],
  '箸': [{ sentence: '箸でご飯を食べます。', translation: '젓가락으로 밥을 먹습니다.' }],
  '牛肉': [{ sentence: '晩御飯は牛肉を食べます。', translation: '저녁밥은 소고기를 먹습니다.' }],
  '地下鉄': [{ sentence: '地下鉄で学校へ行きます。', translation: '지하철로 학교에 갑니다.' }],
  '青': [{ sentence: '青い空がきれいです。', translation: '파란 하늘이 예쁩니다.' }],
  '黄色': [{ sentence: '黄色い花が咲きました。', translation: '노란 꽃이 피었습니다.' }],
  '作文': [{ sentence: '日本語で作文を書きます。', translation: '일본어로 작문을 씁니다.' }],
  '大人': [{ sentence: '彼はもう大人です。', translation: '그는 이제 어른입니다.' }],
  '池': [{ sentence: '池に魚が泳いでいます。', translation: '연못에 물고기가 헤엄치고 있습니다.' }],
  '封筒': [{ sentence: '封筒に手紙を入れます。', translation: '봉투에 편지를 넣습니다.' }],
  '地図': [{ sentence: '地図を見て道を探します。', translation: '지도를 보고 길을 찾습니다.' }],
  '白': [{ sentence: '白いシャツを着ます。', translation: '하얀 셔츠를 입습니다.' }],
  '漢字': [{ sentence: '毎日漢字を練習します。', translation: '매일 한자를 연습합니다.' }],
  '靴下': [{ sentence: '新しい靴下を買いました。', translation: '새 양말을 샀습니다.' }],
  '冷蔵庫': [{ sentence: '冷蔵庫に牛乳があります。', translation: '냉장고에 우유가 있습니다.' }],
  '黒': [{ sentence: '黒いペンで書きます。', translation: '검은색 펜으로 씁니다.' }],
  '卵': [{ sentence: '毎朝、卵を食べます。', translation: '매일 아침 달걀을 먹습니다.' }],
  '歯': [{ sentence: '毎日歯を磨きます。', translation: '매일 이를 닦습니다.' }],
  '食道': [{ sentence: '食堂で昼ご飯を食べます。', translation: '식당에서 점심을 먹습니다.' }], // Note: list had '食堂' (shokudo) but '食道' (shokudo/esophagus) is also possible. Given context, shokudo/cafeteria is intended.
  '日曜日': [{ sentence: '日曜日は休みです。', translation: '일요일은 쉽습니다.' }],
  '誕生日': [{ sentence: '誕生日にプレゼントをもらいました。', translation: '생일에 선물을 받았습니다.' }],
  '私': [{ sentence: '私は学生です。', translation: '저는 학생입니다.' }],
  '皆': [{ sentence: '皆さん、こんにちは。', translation: '여러분, 안녕하세요.' }],
  '本当': [{ sentence: 'それは本当の話ですか。', translation: '그것은 정말 이야기(실화)입니까?' }],
  '自分': [{ sentence: '自分のことは自分でします。', translation: '제 일은 스스로 합니다.' }],
  '町': [{ sentence: '私の町はにぎやかです。', translation: '우리 마을은 번화합니다.' }],
  '鞄': [{ sentence: '新しい鞄が欲しいです。', translation: '새 가방을 갖고 싶습니다.' }],
  '生徒': [{ sentence: '教室に生徒が３０人います。', translation: '교실에 학생이 30명 있습니다.' }],
  '誰': [{ sentence: 'あの人は誰ですか。', translation: '저 사람은 누구입니까?' }],
  '医者': [{ sentence: '私の父は医者です。', translation: '우리 아버지는 의사입니다.' }],
  '薬': [{ sentence: '薬を飲んで寝ます。', translation: '약을 먹고 잡니다.' }],
  '体': [{ sentence: '体を大切にしてください。', translation: '몸 조리 잘 하세요.' }],
  '辞書': [{ sentence: '辞書で意味を調べます。', translation: '사전으로 의미를 찾습니다.' }],
};

async function updateExamples() {
  const allWords = { ...EXAMPLES_MAP, ...AUTOMATIC_EXAMPLES };
  const wordsList = Object.keys(allWords);
  
  console.log(`Updating examples for ${wordsList.length} words...`);

  for (const word of wordsList) {
    const examples = allWords[word];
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

updateExamples();
