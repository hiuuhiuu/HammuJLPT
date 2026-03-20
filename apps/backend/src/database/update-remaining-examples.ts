import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const DATA: Record<string, { sentence: string, translation: string }[]> = {
  // 요일 및 시간
  '火曜日': [{ sentence: '火曜日に映画を見ます。', translation: '화요일에 영화를 봅니다.' }],
  '水曜日': [{ sentence: '水曜日にテニスをします。', translation: '수요일에 테니스를 칩니다.' }],
  '木曜日': [{ sentence: '木曜日に買い物をしますo', translation: '목요일에 쇼핑을 합니다.' }],
  '金曜日': [{ sentence: '金曜日の夜に友達と会います。', translation: '금요일 밤에 친구와 만납니다.' }],
  '土曜日': [{ sentence: '土曜日は仕事が休みです。', translation: '토요일은 일을 쉽니다.' }],
  '月曜日': [{ sentence: '月曜日は忙しいです。', translation: '월요일은 바쁩니다.' }],
  '日曜日': [{ sentence: '日曜日に教会へ行きます。', translation: '일요일에 교회에 갑니다.' }],
  '今朝': [{ sentence: '今朝はパンを食べました。', translation: '오늘 아침에는 빵을 먹었습니다.' }],
  '昨夜': [{ sentence: '昨夜、雨が降りました。', translation: '어젯밤에 비가 왔습니다.' }],
  '毎朝': [{ sentence: '毎朝、６時に起きます。', translation: '매일 아침 6시에 일어납니다.' }],
  '毎晩': [{ sentence: '毎晩、日記を書きます。', translation: '매일 밤 일기를 씁니다.' }],
  '毎年': [{ sentence: '毎年、海外旅行へ行きます。', translation: '매년 해외여행을 갑니다.' }],
  '先週': [{ sentence: '先週、京都へ行きました。', translation: '지난주에 교토에 갔습니다.' }],
  '来週': [{ sentence: '来週の月曜日に会いましょう。', translation: '다음 주 월요일에 만납시다.' }],
  '先月': [{ sentence: '先月、新しい車を買いました。', translation: '지난달에 새 차를 샀습니다.' }],
  '来月': [{ sentence: '来月から日本語の学校に通います。', translation: '다음 달부터 일본어 학교에 다닙니다.' }],
  '今週': [{ sentence: '今週は天気がいいですね。', translation: '이번 주는 날씨가 좋네요.' }],
  '今月': [{ sentence: '今月はテストがあります。', translation: '이번 달은 시험이 있습니다.' }],
  '一昨日': [{ sentence: '一昨日は雨でした。', translation: '그적개는 비가 왔습니다.' }],
  '一昨年': [{ sentence: '一昨年に日本へ来ました。', translation: '재작년에 일본에 왔습니다.' }],
  '再来年': [{ sentence: '再来年に大学を卒業します。', translation: '내후년에 대학교를 졸업합니다.' }],
  '冬休み': [{ sentence: '冬休みにスキーをします。', translation: '겨울 방학에 스키를 탑니다.' }],
  '夏休み': [{ sentence: '夏休みに海へ行きます。', translation: '여름 휴가에 바다에 갑니다.' }],
  '誕生日': [{ sentence: '誕生日にプレゼントをあげました。', translation: '생일에 선물을 주었습니다.' }],

  // 숫자 및 수량
  '二': [{ sentence: 'リンゴが二つあります。', translation: '사과가 두 개 있습니다.' }],
  '三': [{ sentence: '三時にお茶を飲みましょう。', translation: '3시에 차를 마십시다.' }],
  '五': [{ sentence: '五本指の靴下を買いました。', translation: '다섯 손가락 양말을 샀습니다.' }],
  '六': [{ sentence: '六時に晩御飯を食べます。', translation: '6시에 저녁밥을 먹습니다.' }],
  '八': [{ sentence: '八枚の切手を買いました。', translation: '여덟 장의 우표를 샀습니다.' }],
  '千': [{ sentence: 'これは千円です。', translation: '이것은 천 엔입니다.' }],
  '万': [{ sentence: '一万円を貸してください。', translation: '만 엔을 빌려주세요.' }],
  '半分': [{ sentence: 'パンを半分に切ります。', translation: '빵을 반으로 자릅니다.' }],
  '一番': [{ sentence: '一番好きな人は母です。', translation: '가장 좋아하는 사람은 어머니입니다.' }],
  '幾つ': [{ sentence: '卵は幾つありますか。', translation: '계란은 몇 개 있습니까?' }],
  '大勢': [{ sentence: '公園に人が大勢います。', translation: '공원에 사람이 많이 있습니다.' }],
  '少し': [{ sentence: '少し待ってください。', translation: '조금 기다려 주세요.' }],
  '全部': [{ sentence: '全部でいくらですか。', translation: '전부 얼마입니까?' }],

  // 신체 및 건강
  '病気': [{ sentence: '病気で一日中寝ていました。', translation: '병으로 하루 종일 자고 있었습니다.' }],
  '風邪': [{ sentence: '風邪を引いて喉が痛いです。', translation: '감기에 걸려서 목이 아픕니다.' }],
  '痛い': [{ sentence: 'お腹が痛いです。', translation: '배가 아픕니다.' }],
  'お腹': [{ sentence: 'お腹が空きました。', translation: '배가 고픕니다.' }],
  '歯': [{ sentence: '歯をきれいに磨きます。', translation: '이를 깨끗이 닦습니다.' }],
  '声': [{ sentence: '大きい声で話してください。', translation: '큰 목소리로 말해 주세요.' }],
  '体': [{ sentence: '体が丈夫です。', translation: '몸이 튼튼합니다.' }],

  // 의식주 및 사물
  '靴下': [{ sentence: '靴下を履いてください。', translation: '양말을 신어 주세요.' }],
  '洋服': [{ sentence: '明日のパーティーにどの洋服を着ますか。', translation: '내일 파티에 어느 양복(옷)을 입습니까?' }],
  '上着': [{ sentence: '上着を脱いでもいいですか。', translation: '겉옷을 벗어도 됩니까?' }],
  '背広': [{ sentence: '父は背広を着て会社へ行きます。', translation: '아버지는 정장을 입고 회사에 가십니다.' }],
  'Ｙシャツ': [{ sentence: '白いＹシャツを洗いました。', translation: '하얀 와이셔츠를 빨았습니다.' }],
  'ネクタイ': [{ sentence: '新しいネクタイを締めました。', translation: '새 넥타이를 맸습니다.' }],
  '箸': [{ sentence: '箸の使い方を教えてください。', translation: '젓가락 사용법을 알려주세요.' }],
  '茶碗': [{ sentence: '茶碗を割ってしまいました。', translation: '밥공기를 깨고 말았습니다.' }],
  '灰皿': [{ sentence: '灰皿をください。', translation: '재떨이를 주세요.' }],
  '花瓶': [{ sentence: '花瓶に花を飾りました。', translation: '꽃병에 꽃을 장식했습니다.' }],
  '冷蔵庫': [{ sentence: '牛乳は冷蔵庫の中にあります。', translation: '우유는 냉장고 안에 있습니다.' }],
  '石鹸': [{ sentence: '石鹸で手を洗います。', translation: '비누로 손을 씻습니다.' }],
  '時計': [{ sentence: 'この時計はスイスのものです。', translation: '이 시계는 스위스 것입니다.' }],
  '本棚': [{ sentence: '本棚に辞書があります。', translation: '책꽂이에 사전이 있습니다.' }],
  '封筒': [{ sentence: '封筒に手紙と写真を入れました。', translation: '봉투에 편지와 사진을 넣었습니다.' }],
  '万年筆': [{ sentence: '万年筆で手紙を書くのが好きです。', translation: '만년필로 편지를 쓰는 것을 좋아합니다.' }],
  '鉛筆': [{ sentence: '鉛筆を削ります。', translation: '연필을 깎습니다.' }],
  '切手': [{ sentence: '机の中に切手がありますか。', translation: '책상 안에 우표가 있습니까?' }],
  '新聞': [{ sentence: '毎朝、新聞を読みます。', translation: '매일 아침 신문을 읽습니다.' }],
  '葉書': [{ sentence: '友達に葉書を送りました。', translation: '친구에게 엽서를 보냈습니다.' }],

  // 장소 및 위치
  '交差点': [{ sentence: '交差点を右に曲がります。', translation: '교차로를 오른쪽으로 돕니다.' }],
  '交番': [{ sentence: '交番で道を尋ねました。', translation: '파출소에서 길을 물어보았습니다.' }],
  '博物館': [{ sentence: '博物館へ古い絵を見に行きます。', translation: '박물관에 오래된 그림을 보러 갑니다.' }],
  '大使館': [{ sentence: '大使館へビザを取りに行きました。', translation: '대사관에 비자를 받으러 갔습니다.' }],
  '喫茶店': [{ sentence: '駅前の喫茶店で待ち合わせましょう。', translation: '역 앞 다방에서 만납시다.' }],
  '八百屋': [{ sentence: '八百屋で野菜を買いました。', translation: '야채가게에서 야채를 샀습니다.' }],
  '玄関': [{ sentence: '玄関の電気を消してください。', translation: '현관 불을 꺼 주세요.' }],
  '台所': [{ sentence: '母は台所で夕飯を作っています。', translation: '어머니는 부엌에서 저녁을 만들고 계십니다.' }],
  '食堂': [{ sentence: 'お昼ご飯は食堂で食べました。', translation: '점심은 식당에서 먹었습니다.' }],
  '向こう': [{ sentence: '山の向こうに村があります。', translation: '산 너머에 마을이 있습니다.' }],
  '横': [{ sentence: '弟の横に座ってください。', translation: '남동생 옆에 앉아 주세요.' }],
  '辺': [{ sentence: 'この辺に郵便局がありますか。', translation: '이 근처에 우체국이 있습니까?' }],

  // 행동 및 상태 (동사/형용사)
  '歌う': [{ sentence: 'みんなで歌を歌いましょう。', translation: '다 같이 노래를 부릅시다.' }],
  '撮る': [{ sentence: '写真を撮ってもいいですか。', translation: '사진을 찍어도 됩니까?' }],
  '浴びる': [{ sentence: 'シャワーを浴びてから寝ます。', translation: '샤워를 하고 나서 잡니다.' }],
  '締める': [{ sentence: 'シートベルトを締めてください。', translation: '안전벨트를 매 주세요.' }],
  '勤める': [{ sentence: '銀行に勤めています。', translation: '은행에 다니고(근무하고) 있습니다.' }],
  '渡す': [{ sentence: 'プレゼントを渡しました。', translation: '선물을 건네주었습니다.' }],
  '返す': [{ sentence: '図書館に本を返します。', translation: '도서관에 책을 반납합니다.' }],
  '呼ぶ': [{ sentence: 'タクシーを呼んでください。', translation: '택시를 불러 주세요.' }],
  '頼む': [{ sentence: 'コーヒーを二つ頼みました。', translation: '커피를 두 개 주문했습니다(부탁했습니다).' }],
  '売る': [{ sentence: 'あの店は安い靴を売っています。', translation: '저 가게는 싼 신발을 팔고 있습니다.' }],
  '飛ぶ': [{ sentence: '空に鳥が飛んでいます。', translation: '하늘에 새가 날고 있습니다.' }],
  '弾く': [{ sentence: '妹はピアノ을 弾くのが上手です。', translation: '여동생은 피아노를 치는 것을 잘 합니다.' }],
  '晴れる': [{ sentence: '明日は晴れるでしょう。', translation: '내일은 갤 것입니다.' }],
  '曇る': [{ sentence: '午後から曇ってきました。', translation: '오후부터 흐려졌습니다.' }],
  '降る': [{ sentence: '雪が降ってきました。', translation: '눈이 오기 시작했습니다.' }],
  '吹く': [{ sentence: '強い風が吹いています。', translation: '강한 바람이 불고 있습니다.' }],
  '咲く': [{ sentence: '庭に花が咲きました。', translation: '마당에 꽃이 피었습니다.' }],
  '死ぬ': [{ sentence: '金魚が死んでしまいました。', translation: '금붕어가 죽어 버렸습니다.' }],
  '困る': [{ sentence: '道が分からなくて困っています。', translation: '길을 몰라서 곤란합니다.' }],
  '疲れる': [{ sentence: '仕事が忙しくて疲れました。', translation: '일이 바빠서 지쳤습니다.' }],
  '生まれる': [{ sentence: '私は1990年に生まれました。', translation: '저는 1990년에 태어났습니다.' }],
  '住む': [{ sentence: '東京に住んでいます。', translation: '도쿄에 살고 있습니다.' }],
  '並べる': [{ sentence: '机の上に本を並べました。', translation: '책상 위에 책을 늘어놓았습니다.' }],
  '並ぶ': [{ sentence: '銀行の前に人が並んでいます。', translation: '은행 앞에 사람이 줄 서 있습니다.' }],
  '要る': [{ sentence: 'この書類は要りますか。', translation: '이 서류는 필요합니까?' }],
  '成る': [{ sentence: '将来、医者になりたいです。', translation: '장래에 의사가 되고 싶습니다.' }],

  // 기타 부사 및 표현
  // 기타 부사 및 표현
  '時々': [{ sentence: '時々、一人で映画を見に行きます。', translation: '때때로 혼자 영화를 보러 갑니다.' }],
  '多分': [{ sentence: '明日は多分雨でしょう。', translation: '내일은 아마 비가 오겠죠.' }],
  '一緒': [{ sentence: '一緒に晩御飯を食べませんか。', translation: '함께 저녁 먹지 않을래요?' }],
  '立派': [{ sentence: '立派な建物を建てました。', translation: '훌륭한 건물을 지었습니다.' }],
  '結構': [{ sentence: 'いいえ、結構です。', translation: '아니오, 괜찮습니다.' }],
  '丈夫': [{ sentence: 'この靴は丈夫ですね。', translation: '이 신발은 튼튼하네요.' }],
  '賑やか': [{ sentence: 'この町はとても賑やかです。', translation: '이 마을은 매우 번화합니다.' }],
  '上手': [{ sentence: '日本語が上手ですね。', translation: '일본어를 잘 하시네요.' }],
  '下手': [{ sentence: '歌が下手です。', translation: '노래를 못합니다.' }],
  '便利': [{ sentence: '地下鉄はとても便利です。', translation: '지하철은 매우 편리합니다.' }],
  '不便': [{ sentence: 'ここは交通が不便です。', translation: '여기는 교통이 불편합니다.' }],
  
  // 가타카나 단어
  'クラス': [{ sentence: '私たちのクラスは２５人です。', translation: '우리 반은 25명입니다.' }],
  'プール': [{ sentence: 'プールで泳ぎます。', translation: '수영장에서 수영합니다.' }],
  'コーヒー': [{ sentence: '暑いのでアイスコーヒーが飲みたいです。', translation: '더워서 아이스 커피를 마시고 싶습니다.' }],
  'ニュース': [{ sentence: '毎日テレビでニュースを見ます。', translation: '매일 텔레비전으로 뉴스를 봅니다.' }],
  'テーブル': [{ sentence: 'テーブルの上に花があります。', translation: '테이블 위에 꽃이 있습니다.' }],
  'カメラ': [{ sentence: '新しいカメラを買いました。', translation: '새 카메라를 샀습니다.' }],
  'スポーツ': [{ sentence: 'どんなスポーツが好きですか。', translation: '어떤 스포츠를 좋아합니까?' }],
  'ラジオ': [{ sentence: 'ラジオを聞きながら勉強しますo', translation: '라디오를 들으면서 공부합니다.' }],
  'ペン': [{ sentence: '黒いペンを貸してください。', translation: '검은색 펜을 빌려주세요.' }],
  'ベッド': [{ sentence: 'ベッドで本を読みます。', translation: '침대에서 책을 읽습니다.' }],
  'ナイフ': [{ sentence: 'ナイフでリンゴを切りますo', translation: '칼(나이프)로 사과를 자릅니다.' }],
  'アパート': [{ sentence: '私は駅の近くのアパートに住んでいます。', translation: '저는 역 근처 아파트에 살고 있습니다.' }],
  'バター': [{ sentence: 'パンにバターを塗ります。', translation: '빵에 버터를 바릅니다.' }],
  'スカート': [{ sentence: '赤いスカートを買いました。', translation: '빨간 치마를 샀습니다.' }],
  'ポスト': [{ sentence: '手紙をポストに入れました。', translation: '편지를 포스트(우체통)에 넣었습니다.' }],
  'ハンカチ': [{ sentence: 'ハンカチで手を拭きました。', translation: '손수건으로 손을 닦았습니다.' }],
  'カップ': [{ sentence: 'コーヒーカップを洗います。', translation: '커피 컵을 닦습니다.' }],
  'ボールペン': [{ sentence: 'ボールペンで書いてください。', translation: '볼펜으로 써 주세요.' }],
  'スプーン': [{ sentence: 'スプーンでカレーを食べます。', translation: '숟가락으로 카레를 먹습니다.' }],
  'コピー': [{ sentence: 'この書類をコピーしてください。', translation: '이 서류를 복사해 주세요.' }],
  'シャワー': [{ sentence: '朝、シャワーを浴びます。', translation: '아침에 샤워를 합니다.' }],
};

async function sync() {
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
      console.error(`Error ${word}:`, error.message);
    } else {
      process.stdout.write('.');
    }
  }
  console.log('\nDone!');
}

sync();
