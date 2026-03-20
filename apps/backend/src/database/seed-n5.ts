/**
 * N5 카드 시드 데이터 (한자 + 어휘)
 * 실행: npm run seed --prefix apps/backend
 */
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

// ─── 한자 카드 ────────────────────────────────────────────────
const N5_KANJI = [
  { word: '日', readings: ['にち', 'じつ', 'ひ', 'か'], meanings: ['날', '해', '일본', '하루'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '日', stroke_count: 4, examples: [{ sentence: '今日は晴れです。', translation: '오늘은 맑습니다.' }] },
  { word: '月', readings: ['げつ', 'がつ', 'つき'], meanings: ['달', '월', '한 달'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '月', stroke_count: 4, examples: [{ sentence: '月曜日に授業があります。', translation: '월요일에 수업이 있습니다.' }] },
  { word: '火', readings: ['か', 'ひ'], meanings: ['불', '화요일'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '火', stroke_count: 4, examples: [{ sentence: '火曜日に映画を見ます。', translation: '화요일에 영화를 봅니다.' }] },
  { word: '水', readings: ['すい', 'みず'], meanings: ['물', '수요일'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '水', stroke_count: 4, examples: [{ sentence: '水を飲みます。', translation: '물을 마십니다.' }] },
  { word: '木', readings: ['もく', 'き', 'こ'], meanings: ['나무', '목요일'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '木', stroke_count: 4, examples: [{ sentence: '公園に木がたくさんあります。', translation: '공원에 나무가 많이 있습니다.' }] },
  { word: '金', readings: ['きん', 'こん', 'かね', 'かな'], meanings: ['금', '돈', '금요일'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '金', stroke_count: 8, examples: [{ sentence: 'お金がありません。', translation: '돈이 없습니다.' }] },
  { word: '土', readings: ['ど', 'つち'], meanings: ['흙', '토요일'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '土', stroke_count: 3, examples: [{ sentence: '土曜日に買い物をします。', translation: '토요일에 쇼핑을 합니다.' }] },
  { word: '山', readings: ['さん', 'やま'], meanings: ['산'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '山', stroke_count: 3, examples: [{ sentence: '富士山はきれいです。', translation: '후지산은 아름답습니다.' }] },
  { word: '川', readings: ['せん', 'かわ'], meanings: ['강', '하천'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '川', stroke_count: 3, examples: [{ sentence: '川で泳ぎます。', translation: '강에서 수영합니다.' }] },
  { word: '人', readings: ['じん', 'にん', 'ひと'], meanings: ['사람', '인'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '人', stroke_count: 2, examples: [{ sentence: 'あの人は先生です。', translation: '저 사람은 선생님입니다.' }] },
  { word: '大', readings: ['だい', 'たい', 'おお'], meanings: ['크다', '대'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '大', stroke_count: 3, examples: [{ sentence: 'この犬は大きいです。', translation: '이 개는 큽니다.' }] },
  { word: '小', readings: ['しょう', 'ちい', 'こ', 'お'], meanings: ['작다', '소'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '小', stroke_count: 3, examples: [{ sentence: 'この部屋は小さいです。', translation: '이 방은 작습니다.' }] },
  { word: '上', readings: ['じょう', 'うえ', 'あ', 'のぼ'], meanings: ['위', '상', '올라가다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '一', stroke_count: 3, examples: [{ sentence: '机の上に本があります。', translation: '책상 위에 책이 있습니다.' }] },
  { word: '下', readings: ['か', 'した', 'さ', 'くだ'], meanings: ['아래', '하', '내려가다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '一', stroke_count: 3, examples: [{ sentence: '椅子の下に猫がいます。', translation: '의자 아래에 고양이가 있습니다.' }] },
  { word: '中', readings: ['ちゅう', 'じゅう', 'なか'], meanings: ['가운데', '안', '중'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '丨', stroke_count: 4, examples: [{ sentence: 'バッグの中に財布があります。', translation: '가방 안에 지갑이 있습니다.' }] },
  { word: '国', readings: ['こく', 'くに'], meanings: ['나라', '국'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '囗', stroke_count: 8, examples: [{ sentence: 'どの国から来ましたか。', translation: '어느 나라에서 왔습니까?' }] },
  { word: '年', readings: ['ねん', 'とし'], meanings: ['년', '해', '나이'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '干', stroke_count: 6, examples: [{ sentence: '来年、日本に行きます。', translation: '내년에 일본에 갑니다.' }] },
  { word: '時', readings: ['じ', 'とき'], meanings: ['시간', '때', '시'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '日', stroke_count: 10, examples: [{ sentence: '今、何時ですか。', translation: '지금 몇 시입니까?' }] },
  { word: '分', readings: ['ふん', 'ぶん', 'わ'], meanings: ['분', '이해하다', '나누다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '刀', stroke_count: 4, examples: [{ sentence: '三十分後に来てください。', translation: '30분 후에 와 주세요.' }] },
  { word: '半', readings: ['はん'], meanings: ['반', '절반'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '十', stroke_count: 5, examples: [{ sentence: '三時半に待ち合わせましょう。', translation: '3시 반에 만납시다.' }] },
  { word: '今', readings: ['こん', 'きん', 'いま'], meanings: ['지금', '현재'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '人', stroke_count: 4, examples: [{ sentence: '今、何をしていますか。', translation: '지금 무엇을 하고 있습니까?' }] },
  { word: '何', readings: ['なに', 'なん'], meanings: ['무엇', '몇'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '人', stroke_count: 7, examples: [{ sentence: '何が食べたいですか。', translation: '무엇을 먹고 싶습니까?' }] },
  { word: '学', readings: ['がく', 'まな'], meanings: ['배우다', '학문', '학교'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '子', stroke_count: 8, examples: [{ sentence: '大学で勉強しています。', translation: '대학교에서 공부하고 있습니다.' }] },
  { word: '生', readings: ['せい', 'しょう', 'い', 'う', 'なま'], meanings: ['살다', '태어나다', '학생', '날것'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '生', stroke_count: 5, examples: [{ sentence: '私は学生です。', translation: '저는 학생입니다.' }] },
  { word: '先', readings: ['せん', 'さき'], meanings: ['앞', '먼저', '선생'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '儿', stroke_count: 6, examples: [{ sentence: '先生は教室にいます。', translation: '선생님은 교실에 있습니다.' }] },
  { word: '後', readings: ['ご', 'こう', 'あと', 'うし', 'のち'], meanings: ['뒤', '후', '나중에'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '彳', stroke_count: 9, examples: [{ sentence: '後で電話します。', translation: '나중에 전화하겠습니다.' }] },
  { word: '食', readings: ['しょく', 'た', 'く'], meanings: ['먹다', '음식', '식사'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '食', stroke_count: 9, examples: [{ sentence: '朝食を食べましたか。', translation: '아침 식사를 먹었습니까?' }] },
  { word: '飲', readings: ['いん', 'の'], meanings: ['마시다', '음료'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '食', stroke_count: 12, examples: [{ sentence: 'コーヒーを飲みます。', translation: '커피를 마십니다.' }] },
  { word: '見', readings: ['けん', 'み'], meanings: ['보다', '보이다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '見', stroke_count: 7, examples: [{ sentence: 'テレビを見ます。', translation: '텔레비전을 봅니다.' }] },
  { word: '聞', readings: ['ぶん', 'もん', 'き'], meanings: ['듣다', '묻다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '耳', stroke_count: 14, examples: [{ sentence: '音楽を聞きます。', translation: '음악을 듣습니다.' }] },
  { word: '読', readings: ['どく', 'とく', 'よ'], meanings: ['읽다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '言', stroke_count: 14, examples: [{ sentence: '毎日、新聞を読みます。', translation: '매일 신문을 읽습니다.' }] },
  { word: '書', readings: ['しょ', 'か'], meanings: ['쓰다', '책', '서류'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '曰', stroke_count: 10, examples: [{ sentence: '手紙を書きます。', translation: '편지를 씁니다.' }] },
  { word: '語', readings: ['ご', 'かた'], meanings: ['언어', '말', '이야기하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '言', stroke_count: 14, examples: [{ sentence: '日本語が話せますか。', translation: '일본어를 말할 수 있습니까?' }] },
  { word: '話', readings: ['わ', 'はな', 'かた'], meanings: ['말하다', '이야기', '전화하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'kanji', radical: '言', stroke_count: 13, examples: [{ sentence: '友達と電話で話しました。', translation: '친구와 전화로 이야기했습니다.' }] },
];

// ─── 어휘 카드 ────────────────────────────────────────────────
const N5_VOCAB = [
  // 동사
  { word: '食べる', readings: ['たべる'], meanings: ['먹다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'りんごを食べます。', translation: '사과를 먹습니다.' }] },
  { word: '飲む', readings: ['のむ'], meanings: ['마시다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'お茶を飲みます。', translation: '차를 마십니다.' }] },
  { word: '行く', readings: ['いく'], meanings: ['가다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '学校に行きます。', translation: '학교에 갑니다.' }] },
  { word: '来る', readings: ['くる'], meanings: ['오다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '友達が来ます。', translation: '친구가 옵니다.' }] },
  { word: '帰る', readings: ['かえる'], meanings: ['돌아가다', '돌아오다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '家に帰ります。', translation: '집에 돌아갑니다.' }] },
  { word: '起きる', readings: ['おきる'], meanings: ['일어나다', '기상하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '七時に起きます。', translation: '7시에 일어납니다.' }] },
  { word: '寝る', readings: ['ねる'], meanings: ['자다', '눕다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '十一時に寝ます。', translation: '11시에 잡니다.' }] },
  { word: '見る', readings: ['みる'], meanings: ['보다', '바라보다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '映画を見ます。', translation: '영화를 봅니다.' }] },
  { word: '聞く', readings: ['きく'], meanings: ['듣다', '묻다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '音楽を聞きます。', translation: '음악을 듣습니다.' }] },
  { word: '話す', readings: ['はなす'], meanings: ['말하다', '이야기하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '日本語で話します。', translation: '일본어로 말합니다.' }] },
  { word: '読む', readings: ['よむ'], meanings: ['읽다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '本を読みます。', translation: '책을 읽습니다.' }] },
  { word: '書く', readings: ['かく'], meanings: ['쓰다', '적다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '手紙を書きます。', translation: '편지를 씁니다.' }] },
  { word: '買う', readings: ['かう'], meanings: ['사다', '구입하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'パンを買います。', translation: '빵을 삽니다.' }] },
  { word: '作る', readings: ['つくる'], meanings: ['만들다', '제작하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '料理を作ります。', translation: '요리를 만듭니다.' }] },
  { word: '使う', readings: ['つかう'], meanings: ['사용하다', '쓰다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'パソコンを使います。', translation: '컴퓨터를 사용합니다.' }] },
  { word: '出る', readings: ['でる'], meanings: ['나가다', '나오다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '家を出ます。', translation: '집을 나갑니다.' }] },
  { word: '入る', readings: ['はいる'], meanings: ['들어가다', '들어오다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '部屋に入ります。', translation: '방에 들어갑니다.' }] },
  { word: '会う', readings: ['あう'], meanings: ['만나다', '마주치다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '友達に会います。', translation: '친구를 만납니다.' }] },
  { word: '待つ', readings: ['まつ'], meanings: ['기다리다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'バスを待ちます。', translation: '버스를 기다립니다.' }] },
  { word: '分かる', readings: ['わかる'], meanings: ['알다', '이해하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '日本語が分かりますか。', translation: '일본어를 알 수 있습니까?' }] },
  { word: 'ある', readings: ['ある'], meanings: ['있다(사물)', '존재하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '机の上に本があります。', translation: '책상 위에 책이 있습니다.' }] },
  { word: 'いる', readings: ['いる'], meanings: ['있다(사람·동물)', '존재하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '部屋に人がいます。', translation: '방에 사람이 있습니다.' }] },
  { word: 'する', readings: ['する'], meanings: ['하다', '행하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '勉強をします。', translation: '공부를 합니다.' }] },
  // 명사
  { word: '日本語', readings: ['にほんご'], meanings: ['일본어'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '日本語を勉強しています。', translation: '일본어를 공부하고 있습니다.' }] },
  { word: '英語', readings: ['えいご'], meanings: ['영어'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '英語が話せます。', translation: '영어를 말할 수 있습니다.' }] },
  { word: '学校', readings: ['がっこう'], meanings: ['학교'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '学校に行きます。', translation: '학교에 갑니다.' }] },
  { word: '大学', readings: ['だいがく'], meanings: ['대학교', '대학'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '大学で経済を勉強しています。', translation: '대학교에서 경제학을 공부하고 있습니다.' }] },
  { word: '先生', readings: ['せんせい'], meanings: ['선생님', '교사'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '田中先生はやさしいです。', translation: '다나카 선생님은 친절합니다.' }] },
  { word: '学生', readings: ['がくせい'], meanings: ['학생'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '私は大学生です。', translation: '저는 대학생입니다.' }] },
  { word: '友達', readings: ['ともだち'], meanings: ['친구'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '友達と映画を見ます。', translation: '친구와 영화를 봅니다.' }] },
  { word: '家族', readings: ['かぞく'], meanings: ['가족'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '家族と旅行します。', translation: '가족과 여행합니다.' }] },
  { word: '名前', readings: ['なまえ'], meanings: ['이름', '성명'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'お名前は何ですか。', translation: '이름이 무엇입니까?' }] },
  { word: '電話', readings: ['でんわ'], meanings: ['전화'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '電話をかけます。', translation: '전화를 합니다.' }] },
  { word: '電車', readings: ['でんしゃ'], meanings: ['전철', '전차'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '電車で学校に行きます。', translation: '전철로 학교에 갑니다.' }] },
  { word: '駅', readings: ['えき'], meanings: ['역', '정거장'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '駅の前で待っています。', translation: '역 앞에서 기다리고 있습니다.' }] },
  { word: '病院', readings: ['びょういん'], meanings: ['병원'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '病院に行きます。', translation: '병원에 갑니다.' }] },
  { word: '銀行', readings: ['ぎんこう'], meanings: ['은행'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '銀行でお金をおろします。', translation: '은행에서 돈을 찾습니다.' }] },
  { word: '部屋', readings: ['へや'], meanings: ['방', '실'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '部屋をそうじします。', translation: '방을 청소합니다.' }] },
  { word: 'ご飯', readings: ['ごはん'], meanings: ['밥', '식사'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '朝ご飯を食べました。', translation: '아침밥을 먹었습니다.' }] },
  { word: 'お金', readings: ['おかね'], meanings: ['돈', '금전'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'お金が足りません。', translation: '돈이 부족합니다.' }] },
  { word: '時間', readings: ['じかん'], meanings: ['시간'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '時間がありません。', translation: '시간이 없습니다.' }] },
  { word: '仕事', readings: ['しごと'], meanings: ['일', '직업', '업무'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '仕事が忙しいです。', translation: '일이 바쁩니다.' }] },
  { word: '本', readings: ['ほん'], meanings: ['책', '서적'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '本を読みます。', translation: '책을 읽습니다.' }] },
  { word: '映画', readings: ['えいが'], meanings: ['영화'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '映画を見に行きます。', translation: '영화를 보러 갑니다.' }] },
  { word: '音楽', readings: ['おんがく'], meanings: ['음악'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '音楽を聞きます。', translation: '음악을 듣습니다.' }] },
  { word: '公園', readings: ['こうえん'], meanings: ['공원'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '公園で散歩します。', translation: '공원에서 산책합니다.' }] },
  { word: '道', readings: ['みち'], meanings: ['길', '도로', '방법'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '道が分かりません。', translation: '길을 모르겠습니다.' }] },
  // 형용사
  { word: '大きい', readings: ['おおきい'], meanings: ['크다', '큰'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この犬は大きいです。', translation: '이 개는 큽니다.' }] },
  { word: '小さい', readings: ['ちいさい'], meanings: ['작다', '작은'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この部屋は小さいです。', translation: '이 방은 작습니다.' }] },
  { word: '高い', readings: ['たかい'], meanings: ['비싸다', '높다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この服は高いです。', translation: '이 옷은 비쌉니다.' }] },
  { word: '安い', readings: ['やすい'], meanings: ['싸다', '저렴하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'このお店は安いです。', translation: '이 가게는 쌉니다.' }] },
  { word: '新しい', readings: ['あたらしい'], meanings: ['새롭다', '신선하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '新しいパソコンを買いました。', translation: '새 컴퓨터를 샀습니다.' }] },
  { word: '古い', readings: ['ふるい'], meanings: ['오래되다', '낡다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この建物は古いです。', translation: '이 건물은 오래됐습니다.' }] },
  { word: 'きれい', readings: ['きれい'], meanings: ['예쁘다', '깨끗하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この花はきれいです。', translation: '이 꽃은 예쁩니다.' }] },
  { word: '難しい', readings: ['むずかしい'], meanings: ['어렵다', '힘들다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '日本語は難しいですか。', translation: '일본어는 어렵습니까?' }] },
  { word: 'やさしい', readings: ['やさしい'], meanings: ['쉽다', '친절하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この問題はやさしいです。', translation: '이 문제는 쉽습니다.' }] },
  { word: '楽しい', readings: ['たのしい'], meanings: ['즐겁다', '재미있다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '旅行は楽しいです。', translation: '여행은 즐겁습니다.' }] },
  { word: '暑い', readings: ['あつい'], meanings: ['덥다', '뜨겁다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '今日は暑いですね。', translation: '오늘은 덥네요.' }] },
  { word: '寒い', readings: ['さむい'], meanings: ['춥다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '冬は寒いです。', translation: '겨울은 춥습니다.' }] },
  { word: '忙しい', readings: ['いそがしい'], meanings: ['바쁘다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '最近、忙しいです。', translation: '최근에 바쁩니다.' }] },
  { word: 'いい', readings: ['いい', 'よい'], meanings: ['좋다', '괜찮다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'いい天気ですね。', translation: '좋은 날씨네요.' }] },

  // ─── 동사 추가 ────────────────────────────────────────────
  { word: '開ける', readings: ['あける'], meanings: ['열다', '개방하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '窓を開けます。', translation: '창문을 엽니다.' }] },
  { word: '閉める', readings: ['しめる'], meanings: ['닫다', '잠그다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'ドアを閉めます。', translation: '문을 닫습니다.' }] },
  { word: '洗う', readings: ['あらう'], meanings: ['씻다', '세탁하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '手を洗います。', translation: '손을 씻습니다.' }] },
  { word: '乗る', readings: ['のる'], meanings: ['타다', '올라타다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'バスに乗ります。', translation: '버스를 탑니다.' }] },
  { word: '降りる', readings: ['おりる'], meanings: ['내리다', '하차하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '駅で降ります。', translation: '역에서 내립니다.' }] },
  { word: '歩く', readings: ['あるく'], meanings: ['걷다', '보행하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '公園を歩きます。', translation: '공원을 걷습니다.' }] },
  { word: '走る', readings: ['はしる'], meanings: ['달리다', '뛰다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '毎朝、走ります。', translation: '매일 아침 달립니다.' }] },
  { word: '泳ぐ', readings: ['およぐ'], meanings: ['수영하다', '헤엄치다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'プールで泳ぎます。', translation: '수영장에서 수영합니다.' }] },
  { word: '持つ', readings: ['もつ'], meanings: ['가지다', '들다', '소지하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'かばんを持ちます。', translation: '가방을 듭니다.' }] },
  { word: '教える', readings: ['おしえる'], meanings: ['가르치다', '알려주다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '道を教えます。', translation: '길을 알려줍니다.' }] },
  { word: '働く', readings: ['はたらく'], meanings: ['일하다', '근무하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '会社で働きます。', translation: '회사에서 일합니다.' }] },
  { word: '休む', readings: ['やすむ'], meanings: ['쉬다', '휴식하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '日曜日は休みます。', translation: '일요일은 쉽니다.' }] },
  { word: '遊ぶ', readings: ['あそぶ'], meanings: ['놀다', '즐기다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '子どもが公園で遊んでいます。', translation: '아이가 공원에서 놀고 있습니다.' }] },
  { word: '忘れる', readings: ['わすれる'], meanings: ['잊다', '잊어버리다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '宿題を忘れました。', translation: '숙제를 잊었습니다.' }] },
  { word: '覚える', readings: ['おぼえる'], meanings: ['외우다', '기억하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '単語を覚えます。', translation: '단어를 외웁니다.' }] },
  { word: '知る', readings: ['しる'], meanings: ['알다', '인식하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'あの人を知っていますか。', translation: '저 사람을 알고 있습니까?' }] },
  { word: '立つ', readings: ['たつ'], meanings: ['서다', '일어서다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '席を立ちます。', translation: '자리에서 일어섭니다.' }] },
  { word: '座る', readings: ['すわる'], meanings: ['앉다', '착석하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'いすに座ります。', translation: '의자에 앉습니다.' }] },
  { word: '切る', readings: ['きる'], meanings: ['자르다', '끊다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'はさみで紙を切ります。', translation: '가위로 종이를 자릅니다.' }] },
  { word: '着る', readings: ['きる'], meanings: ['(옷을) 입다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'コートを着ます。', translation: '코트를 입습니다.' }] },
  { word: '脱ぐ', readings: ['ぬぐ'], meanings: ['(옷을) 벗다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '靴を脱ぎます。', translation: '신발을 벗습니다.' }] },
  { word: '置く', readings: ['おく'], meanings: ['놓다', '두다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '机の上に本を置きます。', translation: '책상 위에 책을 놓습니다.' }] },
  { word: '貸す', readings: ['かす'], meanings: ['빌려주다', '대여하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '友達に本を貸します。', translation: '친구에게 책을 빌려줍니다.' }] },
  { word: '借りる', readings: ['かりる'], meanings: ['빌리다', '차용하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '図書館で本を借ります。', translation: '도서관에서 책을 빌립니다.' }] },
  { word: '泊まる', readings: ['とまる'], meanings: ['묵다', '숙박하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'ホテルに泊まります。', translation: '호텔에 묵습니다.' }] },
  { word: '着く', readings: ['つく'], meanings: ['도착하다', '닿다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '駅に着きました。', translation: '역에 도착했습니다.' }] },
  { word: '渡る', readings: ['わたる'], meanings: ['건너다', '넘어가다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '橋を渡ります。', translation: '다리를 건넙니다.' }] },
  { word: '曲がる', readings: ['まがる'], meanings: ['구부러지다', '돌다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '右に曲がります。', translation: '오른쪽으로 돌아갑니다.' }] },
  { word: '送る', readings: ['おくる'], meanings: ['보내다', '전송하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'メールを送ります。', translation: '이메일을 보냅니다.' }] },
  { word: '押す', readings: ['おす'], meanings: ['누르다', '밀다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'ボタンを押します。', translation: '버튼을 누릅니다.' }] },
  { word: '引く', readings: ['ひく'], meanings: ['당기다', '끌다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'ドアを引きます。', translation: '문을 당깁니다.' }] },
  { word: '止める', readings: ['とめる'], meanings: ['멈추다', '중지하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '車を止めます。', translation: '차를 세웁니다.' }] },
  { word: '始まる', readings: ['はじまる'], meanings: ['시작되다', '개시되다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '授業が始まります。', translation: '수업이 시작됩니다.' }] },
  { word: '終わる', readings: ['おわる'], meanings: ['끝나다', '완료되다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '授業が終わります。', translation: '수업이 끝납니다.' }] },
  { word: 'なる', readings: ['なる'], meanings: ['되다', '~이 되다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '先生になりたいです。', translation: '선생님이 되고 싶습니다.' }] },
  { word: '思う', readings: ['おもう'], meanings: ['생각하다', '~라고 여기다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'いいと思います。', translation: '좋다고 생각합니다.' }] },
  { word: '習う', readings: ['ならう'], meanings: ['배우다', '익히다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'ピアノを習っています。', translation: '피아노를 배우고 있습니다.' }] },
  { word: '笑う', readings: ['わらう'], meanings: ['웃다', '미소 짓다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '面白くて笑います。', translation: '재미있어서 웃습니다.' }] },
  { word: '泣く', readings: ['なく'], meanings: ['울다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '映画を見て泣きました。', translation: '영화를 보고 울었습니다.' }] },
  { word: 'かける', readings: ['かける'], meanings: ['걸다', '전화하다', '앉다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '電話をかけます。', translation: '전화를 겁니다.' }] },
  { word: '入れる', readings: ['いれる'], meanings: ['넣다', '집어넣다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'バッグに入れます。', translation: '가방에 넣습니다.' }] },
  { word: '出す', readings: ['だす'], meanings: ['꺼내다', '내다', '제출하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'レポートを出します。', translation: '리포트를 제출합니다.' }] },

  // ─── 명사 추가 ────────────────────────────────────────────
  { word: '食べ物', readings: ['たべもの'], meanings: ['음식', '먹을 것'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '好きな食べ物は何ですか。', translation: '좋아하는 음식은 무엇입니까?' }] },
  { word: '飲み物', readings: ['のみもの'], meanings: ['음료', '마실 것'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '飲み物を持ってきます。', translation: '음료를 가져오겠습니다.' }] },
  { word: '野菜', readings: ['やさい'], meanings: ['채소', '야채'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '野菜を食べます。', translation: '채소를 먹습니다.' }] },
  { word: '果物', readings: ['くだもの'], meanings: ['과일'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '果物が好きです。', translation: '과일을 좋아합니다.' }] },
  { word: '肉', readings: ['にく'], meanings: ['고기', '살'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '肉を焼きます。', translation: '고기를 굽습니다.' }] },
  { word: '魚', readings: ['さかな'], meanings: ['물고기', '생선'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '魚を食べます。', translation: '생선을 먹습니다.' }] },
  { word: 'パン', readings: ['パン'], meanings: ['빵'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '朝はパンを食べます。', translation: '아침에는 빵을 먹습니다.' }] },
  { word: 'コーヒー', readings: ['コーヒー'], meanings: ['커피'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'コーヒーを飲みます。', translation: '커피를 마십니다.' }] },
  { word: 'お茶', readings: ['おちゃ'], meanings: ['차', '녹차'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'お茶を一杯どうぞ。', translation: '차 한 잔 드세요.' }] },
  { word: '牛乳', readings: ['ぎゅうにゅう'], meanings: ['우유'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '毎朝、牛乳を飲みます。', translation: '매일 아침 우유를 마십니다.' }] },
  { word: '犬', readings: ['いぬ'], meanings: ['개'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '犬を飼っています。', translation: '개를 키우고 있습니다.' }] },
  { word: '猫', readings: ['ねこ'], meanings: ['고양이'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '猫が好きです。', translation: '고양이를 좋아합니다.' }] },
  { word: '鳥', readings: ['とり'], meanings: ['새', '조류'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '鳥が鳴いています。', translation: '새가 울고 있습니다.' }] },
  { word: '服', readings: ['ふく'], meanings: ['옷', '의복', '복장'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '新しい服を買いました。', translation: '새 옷을 샀습니다.' }] },
  { word: '靴', readings: ['くつ'], meanings: ['신발', '구두'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '靴を履きます。', translation: '신발을 신습니다.' }] },
  { word: '帽子', readings: ['ぼうし'], meanings: ['모자'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '帽子をかぶります。', translation: '모자를 씁니다.' }] },
  { word: 'かばん', readings: ['かばん'], meanings: ['가방'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'かばんを持ちます。', translation: '가방을 듭니다.' }] },
  { word: '財布', readings: ['さいふ'], meanings: ['지갑'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '財布をなくしました。', translation: '지갑을 잃어버렸습니다.' }] },
  { word: '目', readings: ['め'], meanings: ['눈', '시력'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '目が痛いです。', translation: '눈이 아픕니다.' }] },
  { word: '耳', readings: ['みみ'], meanings: ['귀'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '耳が聞こえません。', translation: '귀가 들리지 않습니다.' }] },
  { word: '鼻', readings: ['はな'], meanings: ['코'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '鼻が高いです。', translation: '코가 높습니다.' }] },
  { word: '口', readings: ['くち'], meanings: ['입', '말', '구멍'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '口を開けてください。', translation: '입을 벌려 주세요.' }] },
  { word: '手', readings: ['て'], meanings: ['손', '팔'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '手を洗います。', translation: '손을 씻습니다.' }] },
  { word: '足', readings: ['あし'], meanings: ['발', '다리'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '足が痛いです。', translation: '발이 아픕니다.' }] },
  { word: '頭', readings: ['あたま'], meanings: ['머리', '두뇌'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '頭が痛いです。', translation: '머리가 아픕니다.' }] },
  { word: '天気', readings: ['てんき'], meanings: ['날씨', '기상'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '今日の天気はいいですね。', translation: '오늘 날씨가 좋네요.' }] },
  { word: '雨', readings: ['あめ'], meanings: ['비'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '雨が降っています。', translation: '비가 오고 있습니다.' }] },
  { word: '雪', readings: ['ゆき'], meanings: ['눈'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '雪が降りました。', translation: '눈이 내렸습니다.' }] },
  { word: '風', readings: ['かぜ'], meanings: ['바람', '감기'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '強い風が吹いています。', translation: '강한 바람이 불고 있습니다.' }] },
  { word: '空', readings: ['そら'], meanings: ['하늘'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '空が青いです。', translation: '하늘이 파랗습니다.' }] },
  { word: '昨日', readings: ['きのう'], meanings: ['어제'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '昨日、映画を見ました。', translation: '어제 영화를 봤습니다.' }] },
  { word: '明日', readings: ['あした', 'あす'], meanings: ['내일'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '明日、学校に行きます。', translation: '내일 학교에 갑니다.' }] },
  { word: '今日', readings: ['きょう'], meanings: ['오늘'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '今日は暖かいですね。', translation: '오늘은 따뜻하네요.' }] },
  { word: '毎日', readings: ['まいにち'], meanings: ['매일', '날마다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '毎日、勉強します。', translation: '매일 공부합니다.' }] },
  { word: '毎週', readings: ['まいしゅう'], meanings: ['매주', '주마다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '毎週、テニスをします。', translation: '매주 테니스를 합니다.' }] },
  { word: '来年', readings: ['らいねん'], meanings: ['내년', '다음 해'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '来年、日本に行きます。', translation: '내년에 일본에 갑니다.' }] },
  { word: '去年', readings: ['きょねん'], meanings: ['작년', '지난 해'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '去年、東京に行きました。', translation: '작년에 도쿄에 갔습니다.' }] },
  { word: '朝', readings: ['あさ'], meanings: ['아침', '오전'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '朝ご飯を食べます。', translation: '아침밥을 먹습니다.' }] },
  { word: '昼', readings: ['ひる'], meanings: ['낮', '점심'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '昼ご飯を食べましょう。', translation: '점심을 먹읍시다.' }] },
  { word: '夜', readings: ['よる'], meanings: ['밤', '저녁'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '夜は早く寝ます。', translation: '밤에는 일찍 잡니다.' }] },
  { word: '午前', readings: ['ごぜん'], meanings: ['오전', '아침'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '午前十時に出発します。', translation: '오전 10시에 출발합니다.' }] },
  { word: '午後', readings: ['ごご'], meanings: ['오후'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '午後から雨が降ります。', translation: '오후부터 비가 옵니다.' }] },
  { word: '春', readings: ['はる'], meanings: ['봄'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '春は桜がきれいです。', translation: '봄은 벚꽃이 예쁩니다.' }] },
  { word: '夏', readings: ['なつ'], meanings: ['여름'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '夏は暑いです。', translation: '여름은 덥습니다.' }] },
  { word: '秋', readings: ['あき'], meanings: ['가을'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '秋は紅葉がきれいです。', translation: '가을은 단풍이 예쁩니다.' }] },
  { word: '冬', readings: ['ふゆ'], meanings: ['겨울'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '冬はスキーをします。', translation: '겨울에 스키를 탑니다.' }] },
  { word: '右', readings: ['みぎ'], meanings: ['오른쪽', '우'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '右に曲がります。', translation: '오른쪽으로 돌아갑니다.' }] },
  { word: '左', readings: ['ひだり'], meanings: ['왼쪽', '좌'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '左に曲がります。', translation: '왼쪽으로 돌아갑니다.' }] },
  { word: '前', readings: ['まえ'], meanings: ['앞', '전', '이전'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '駅の前で待っています。', translation: '역 앞에서 기다리고 있습니다.' }] },
  { word: '後ろ', readings: ['うしろ'], meanings: ['뒤', '뒤쪽'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '後ろを見てください。', translation: '뒤를 봐 주세요.' }] },
  { word: '隣', readings: ['となり'], meanings: ['옆', '이웃', '이웃집'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '隣に座ります。', translation: '옆에 앉습니다.' }] },
  { word: '外', readings: ['そと'], meanings: ['밖', '바깥', '외부'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '外で遊びます。', translation: '밖에서 놀겠습니다.' }] },
  { word: '会社', readings: ['かいしゃ'], meanings: ['회사', '기업'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '会社に行きます。', translation: '회사에 갑니다.' }] },
  { word: 'レストラン', readings: ['レストラン'], meanings: ['레스토랑', '식당'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'レストランで食べます。', translation: '레스토랑에서 먹습니다.' }] },
  { word: 'スーパー', readings: ['スーパー'], meanings: ['슈퍼마켓', '마트'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'スーパーで買い物します。', translation: '슈퍼에서 쇼핑합니다.' }] },
  { word: 'デパート', readings: ['デパート'], meanings: ['백화점'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'デパートで服を買います。', translation: '백화점에서 옷을 삽니다.' }] },
  { word: '図書館', readings: ['としょかん'], meanings: ['도서관'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '図書館で本を借ります。', translation: '도서관에서 책을 빌립니다.' }] },
  { word: '郵便局', readings: ['ゆうびんきょく'], meanings: ['우체국'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '郵便局で手紙を送ります。', translation: '우체국에서 편지를 보냅니다.' }] },
  { word: '母', readings: ['はは', 'おかあさん'], meanings: ['어머니', '엄마'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '母は料理が上手です。', translation: '어머니는 요리를 잘 합니다.' }] },
  { word: '父', readings: ['ちち', 'おとうさん'], meanings: ['아버지', '아빠'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '父は会社員です。', translation: '아버지는 회사원입니다.' }] },
  { word: '兄', readings: ['あに', 'おにいさん'], meanings: ['오빠', '형'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '兄は大学生です。', translation: '형(오빠)은 대학생입니다.' }] },
  { word: '姉', readings: ['あね', 'おねえさん'], meanings: ['누나', '언니'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '姉は結婚しています。', translation: '누나(언니)는 결혼했습니다.' }] },
  { word: '弟', readings: ['おとうと'], meanings: ['남동생'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '弟は高校生です。', translation: '남동생은 고등학생입니다.' }] },
  { word: '妹', readings: ['いもうと'], meanings: ['여동생'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '妹は中学生です。', translation: '여동생은 중학생입니다.' }] },
  { word: '子供', readings: ['こども'], meanings: ['아이', '어린이', '자녀'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '子供が遊んでいます。', translation: '아이가 놀고 있습니다.' }] },
  { word: 'バス', readings: ['バス'], meanings: ['버스'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'バスで行きます。', translation: '버스로 갑니다.' }] },
  { word: 'タクシー', readings: ['タクシー'], meanings: ['택시'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'タクシーに乗ります。', translation: '택시를 탑니다.' }] },
  { word: '自転車', readings: ['じてんしゃ'], meanings: ['자전거'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '自転車で学校に行きます。', translation: '자전거로 학교에 갑니다.' }] },
  { word: '飛行機', readings: ['ひこうき'], meanings: ['비행기'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '飛行機で旅行します。', translation: '비행기로 여행합니다.' }] },
  { word: '車', readings: ['くるま'], meanings: ['자동차', '차'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '車で行きます。', translation: '차로 갑니다.' }] },
  { word: '写真', readings: ['しゃしん'], meanings: ['사진'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '写真を撮ります。', translation: '사진을 찍습니다.' }] },
  { word: '手紙', readings: ['てがみ'], meanings: ['편지', '서신'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '手紙を書きます。', translation: '편지를 씁니다.' }] },
  { word: 'テレビ', readings: ['テレビ'], meanings: ['텔레비전', 'TV'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'テレビを見ます。', translation: '텔레비전을 봅니다.' }] },
  { word: 'パソコン', readings: ['パソコン'], meanings: ['컴퓨터', 'PC'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'パソコンで仕事します。', translation: '컴퓨터로 일합니다.' }] },
  { word: '東', readings: ['ひがし'], meanings: ['동쪽', '동'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '東から太陽が昇ります。', translation: '동쪽에서 해가 뜹니다.' }] },
  { word: '西', readings: ['にし'], meanings: ['서쪽', '서'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '太陽は西に沈みます。', translation: '해는 서쪽으로 집니다.' }] },
  { word: '南', readings: ['みなみ'], meanings: ['남쪽', '남'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '南の国に行きたいです。', translation: '남쪽 나라에 가고 싶습니다.' }] },
  { word: '北', readings: ['きた'], meanings: ['북쪽', '북'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '北は寒いです。', translation: '북쪽은 춥습니다.' }] },
  { word: '旅行', readings: ['りょこう'], meanings: ['여행'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '旅行が好きです。', translation: '여행을 좋아합니다.' }] },
  { word: '料理', readings: ['りょうり'], meanings: ['요리', '음식'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '料理を作ります。', translation: '요리를 만듭니다.' }] },
  { word: '勉強', readings: ['べんきょう'], meanings: ['공부', '학습'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '毎日、勉強します。', translation: '매일 공부합니다.' }] },
  { word: '散歩', readings: ['さんぽ'], meanings: ['산책'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '犬と散歩します。', translation: '개와 산책합니다.' }] },
  { word: '掃除', readings: ['そうじ'], meanings: ['청소', '정리'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '部屋を掃除します。', translation: '방을 청소합니다.' }] },
  { word: '洗濯', readings: ['せんたく'], meanings: ['빨래', '세탁'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '洗濯をします。', translation: '빨래를 합니다.' }] },
  { word: '買い物', readings: ['かいもの'], meanings: ['쇼핑', '장보기'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'スーパーで買い物します。', translation: '슈퍼에서 쇼핑합니다.' }] },
  { word: '宿題', readings: ['しゅくだい'], meanings: ['숙제', '과제'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '宿題をします。', translation: '숙제를 합니다.' }] },
  { word: '授業', readings: ['じゅぎょう'], meanings: ['수업', '강의'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '授業が始まります。', translation: '수업이 시작됩니다.' }] },
  { word: 'テスト', readings: ['テスト'], meanings: ['시험', '테스트'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'テストがあります。', translation: '시험이 있습니다.' }] },
  { word: '質問', readings: ['しつもん'], meanings: ['질문', '문의'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '質問があります。', translation: '질문이 있습니다.' }] },
  { word: '答え', readings: ['こたえ'], meanings: ['대답', '답', '답변'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '答えを教えてください。', translation: '답을 알려주세요.' }] },
  { word: 'ホテル', readings: ['ホテル'], meanings: ['호텔'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'ホテルに泊まります。', translation: '호텔에 묵습니다.' }] },
  { word: '地図', readings: ['ちず'], meanings: ['지도'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '地図を見ます。', translation: '지도를 봅니다.' }] },
  { word: '言葉', readings: ['ことば'], meanings: ['말', '단어', '언어'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '難しい言葉があります。', translation: '어려운 단어가 있습니다.' }] },
  { word: '新聞', readings: ['しんぶん'], meanings: ['신문'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '毎朝、新聞を読みます。', translation: '매일 아침 신문을 읽습니다.' }] },
  { word: '雑誌', readings: ['ざっし'], meanings: ['잡지'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '雑誌を読みます。', translation: '잡지를 읽습니다.' }] },

  // ─── 형용사 추가 ────────────────────────────────────────────
  { word: '長い', readings: ['ながい'], meanings: ['길다', '오래되다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この川は長いです。', translation: '이 강은 깁니다.' }] },
  { word: '短い', readings: ['みじかい'], meanings: ['짧다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'スカートが短いです。', translation: '치마가 짧습니다.' }] },
  { word: '広い', readings: ['ひろい'], meanings: ['넓다', '광활하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この部屋は広いです。', translation: '이 방은 넓습니다.' }] },
  { word: '狭い', readings: ['せまい'], meanings: ['좁다', '협소하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この部屋は狭いです。', translation: '이 방은 좁습니다.' }] },
  { word: '面白い', readings: ['おもしろい'], meanings: ['재미있다', '흥미롭다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この映画は面白いです。', translation: '이 영화는 재미있습니다.' }] },
  { word: 'かわいい', readings: ['かわいい'], meanings: ['귀엽다', '사랑스럽다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '赤ちゃんがかわいいです。', translation: '아기가 귀엽습니다.' }] },
  { word: 'おいしい', readings: ['おいしい'], meanings: ['맛있다', '맛이 좋다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この料理はおいしいです。', translation: '이 요리는 맛있습니다.' }] },
  { word: 'まずい', readings: ['まずい'], meanings: ['맛없다', '맛이 없다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この料理はまずいです。', translation: '이 요리는 맛없습니다.' }] },
  { word: 'うれしい', readings: ['うれしい'], meanings: ['기쁘다', '즐겁다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '合格してうれしいです。', translation: '합격해서 기쁩니다.' }] },
  { word: 'かなしい', readings: ['かなしい'], meanings: ['슬프다', '애수롭다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'かなしいニュースです。', translation: '슬픈 소식입니다.' }] },
  { word: '重い', readings: ['おもい'], meanings: ['무겁다', '중요하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'このかばんは重いです。', translation: '이 가방은 무겁습니다.' }] },
  { word: '軽い', readings: ['かるい'], meanings: ['가볍다', '경미하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'このかばんは軽いです。', translation: '이 가방은 가볍습니다.' }] },
  { word: '速い', readings: ['はやい'], meanings: ['빠르다', '신속하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '新幹線は速いです。', translation: '신칸센은 빠릅니다.' }] },
  { word: '遅い', readings: ['おそい'], meanings: ['느리다', '늦다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '今日は起きるのが遅かったです。', translation: '오늘은 일어나는 것이 늦었습니다.' }] },
  { word: '温かい', readings: ['あたたかい'], meanings: ['따뜻하다', '온화하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '温かいお茶を飲みます。', translation: '따뜻한 차를 마십니다.' }] },
  { word: '涼しい', readings: ['すずしい'], meanings: ['시원하다', '선선하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '秋は涼しいです。', translation: '가을은 시원합니다.' }] },
  { word: '冷たい', readings: ['つめたい'], meanings: ['차갑다', '쌀쌀하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '冷たい水を飲みます。', translation: '차가운 물을 마십니다.' }] },
  { word: '若い', readings: ['わかい'], meanings: ['젊다', '어리다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '若い人が多いです。', translation: '젊은 사람이 많습니다.' }] },
  { word: '明るい', readings: ['あかるい'], meanings: ['밝다', '쾌활하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この部屋は明るいです。', translation: '이 방은 밝습니다.' }] },
  { word: '暗い', readings: ['くらい'], meanings: ['어둡다', '우울하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '夜は暗いです。', translation: '밤에는 어둡습니다.' }] },

  // ─── な형용사 ────────────────────────────────────────────
  { word: '好き', readings: ['すき'], meanings: ['좋아하다', '좋아함'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '音楽が好きです。', translation: '음악을 좋아합니다.' }] },
  { word: '嫌い', readings: ['きらい'], meanings: ['싫어하다', '싫음'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '虫が嫌いです。', translation: '벌레가 싫습니다.' }] },
  { word: '元気', readings: ['げんき'], meanings: ['건강하다', '활기차다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '元気ですか。', translation: '잘 지내고 있습니까?' }] },
  { word: '暇', readings: ['ひま'], meanings: ['한가하다', '틈', '여유'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '暇なときは本を読みます。', translation: '한가할 때는 책을 읽습니다.' }] },
  { word: '大丈夫', readings: ['だいじょうぶ'], meanings: ['괜찮다', '문제없다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '大丈夫ですか。', translation: '괜찮습니까?' }] },
  { word: '静か', readings: ['しずか'], meanings: ['조용하다', '고요하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '図書館は静かです。', translation: '도서관은 조용합니다.' }] },
  { word: '賑やか', readings: ['にぎやか'], meanings: ['활기차다', '번화하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '駅前は賑やかです。', translation: '역 앞은 활기찹니다.' }] },
  { word: '便利', readings: ['べんり'], meanings: ['편리하다', '편하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'スマホは便利です。', translation: '스마트폰은 편리합니다.' }] },
  { word: '上手', readings: ['じょうず'], meanings: ['잘하다', '능숙하다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '英語が上手ですね。', translation: '영어를 잘 하시네요.' }] },
  { word: '下手', readings: ['へた'], meanings: ['못하다', '서툴다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '歌が下手です。', translation: '노래를 못합니다.' }] },
  { word: '有名', readings: ['ゆうめい'], meanings: ['유명하다', '잘 알려지다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この店は有名です。', translation: '이 가게는 유명합니다.' }] },

  // ─── 부사 / 기타 ────────────────────────────────────────────
  { word: 'たくさん', readings: ['たくさん'], meanings: ['많이', '많은'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'たくさん食べました。', translation: '많이 먹었습니다.' }] },
  { word: 'すこし', readings: ['すこし'], meanings: ['조금', '약간'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '少し待ってください。', translation: '조금 기다려 주세요.' }] },
  { word: 'とても', readings: ['とても'], meanings: ['매우', '굉장히'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'とても楽しかったです。', translation: '매우 즐거웠습니다.' }] },
  { word: 'あまり', readings: ['あまり'], meanings: ['별로(~않다)', '그다지'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'あまり好きじゃないです。', translation: '별로 좋아하지 않습니다.' }] },
  { word: 'もっと', readings: ['もっと'], meanings: ['더', '더욱'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'もっと勉強します。', translation: '더 공부하겠습니다.' }] },
  { word: 'もう', readings: ['もう'], meanings: ['이미', '벌써', '더'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'もう食べましたか。', translation: '이미 먹었습니까?' }] },
  { word: 'まだ', readings: ['まだ'], meanings: ['아직', '여전히'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'まだ終わっていません。', translation: '아직 끝나지 않았습니다.' }] },
  { word: 'すぐ', readings: ['すぐ'], meanings: ['곧', '즉시', '바로'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'すぐ来ます。', translation: '곧 오겠습니다.' }] },
  { word: 'よく', readings: ['よく'], meanings: ['자주', '잘', '충분히'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'よく映画を見ます。', translation: '자주 영화를 봅니다.' }] },
  { word: 'いつも', readings: ['いつも'], meanings: ['항상', '언제나', '늘'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'いつも早く起きます。', translation: '항상 일찍 일어납니다.' }] },
  { word: 'ときどき', readings: ['ときどき'], meanings: ['때때로', '가끔'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'ときどき映画を見ます。', translation: '가끔 영화를 봅니다.' }] },
  { word: 'たいてい', readings: ['たいてい'], meanings: ['대체로', '보통', '대개'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'たいてい七時に起きます。', translation: '대체로 7시에 일어납니다.' }] },
  { word: 'ぜんぜん', readings: ['ぜんぜん'], meanings: ['전혀(~않다)', '전혀'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'ぜんぜん分かりません。', translation: '전혀 모르겠습니다.' }] },
  { word: 'いっしょに', readings: ['いっしょに'], meanings: ['함께', '같이'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '一緒に行きましょう。', translation: '함께 갑시다.' }] },
  { word: 'ひとりで', readings: ['ひとりで'], meanings: ['혼자서', '단독으로'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '一人で行きます。', translation: '혼자서 갑니다.' }] },

  // ─── 표현 / 인사말 ────────────────────────────────────────
  { word: 'ありがとう', readings: ['ありがとう'], meanings: ['감사합니다', '고맙습니다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'ありがとうございます。', translation: '감사합니다.' }] },
  { word: 'すみません', readings: ['すみません'], meanings: ['실례합니다', '미안합니다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'すみません、道を教えてください。', translation: '실례합니다, 길을 알려주세요.' }] },
  { word: 'どうぞ', readings: ['どうぞ'], meanings: ['부디', '어서', '제발'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'どうぞ座ってください。', translation: '어서 앉으세요.' }] },
  { word: 'どうも', readings: ['どうも'], meanings: ['감사합니다', '어쩐지', '어떻게도'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'どうもありがとう。', translation: '정말 감사합니다.' }] },
  { word: 'はじめまして', readings: ['はじめまして'], meanings: ['처음 뵙겠습니다', '만나서 반갑습니다'], cert_level: 'N5', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'はじめまして、田中です。', translation: '처음 뵙겠습니다, 다나카입니다.' }] },
];

const ALL_N5 = [...N5_KANJI, ...N5_VOCAB];

// ─── 유사 한자 그룹 ──────────────────────────────────────────
const SIMILAR_GROUPS = [
  { label: '土 vs 士', description: '土(つち・흙)는 아래선이 길고, 士(さむらい・선비)는 위선이 길다', card_words: ['土'] },
  { label: '大 vs 人', description: '大(おお・크다)는 팔을 벌린 사람, 人(ひと・사람)은 걷는 사람', card_words: ['大', '人'] },
  { label: '日 vs 月', description: '日(ひ・해)은 사각형 안에 선 하나, 月(つき・달)은 C자 모양에 선 두 개', card_words: ['日', '月'] },
  { label: '上 vs 下', description: '上(うえ・위)는 선 위로 돌출, 下(した・아래)는 선 아래로 돌출', card_words: ['上', '下'] },
  { label: '大 vs 小', description: '大(おお・크다)와 小(ちい・작다)는 크기를 나타내는 반의어', card_words: ['大', '小'] },
];

async function seed() {
  console.log('🌱 N5 카드 시드 시작...');

  // 1. 기존 N5 카드 조회 (중복 방지)
  const { data: existing } = await supabase
    .from('cards')
    .select('word')
    .eq('cert_level', 'N5')
    .eq('cert_type', 'JLPT');

  const existingSet = new Set((existing ?? []).map((c: any) => c.word));
  const newCards = ALL_N5.filter((c) => !existingSet.has(c.word));

  if (newCards.length === 0) {
    console.log('이미 모든 N5 카드가 존재합니다.');
  } else {
    const { data: insertedCards, error } = await supabase
      .from('cards')
      .insert(newCards)
      .select('id, word');

    if (error) {
      console.error('카드 삽입 오류:', error.message);
      process.exit(1);
    }
    console.log(`✅ N5 카드 ${insertedCards?.length}개 삽입 완료 (한자: ${N5_KANJI.filter(c => !existingSet.has(c.word)).length}, 어휘: ${N5_VOCAB.filter(c => !existingSet.has(c.word)).length})`);
  }

  // 1b. 기존 한자 카드의 word_type 교정 (컬럼 추가 이후 기본값으로 'vocab' 채워진 케이스)
  const kanjiWords = N5_KANJI.map(c => c.word);
  const { error: updateErr } = await supabase
    .from('cards')
    .update({ word_type: 'kanji' })
    .eq('cert_level', 'N5')
    .eq('cert_type', 'JLPT')
    .in('word', kanjiWords);
  if (updateErr) {
    console.warn('한자 word_type 교정 실패:', updateErr.message);
  } else {
    console.log(`✅ 한자 word_type 교정 완료 (${kanjiWords.length}개)`);
  }

  // 2. 전체 N5 카드 맵 조회
  const { data: allCards } = await supabase
    .from('cards')
    .select('id, word')
    .eq('cert_level', 'N5')
    .eq('cert_type', 'JLPT');

  const cardMap = new Map((allCards ?? []).map((c) => [c.word, c.id]));

  // 3. 유사 한자 그룹 삽입
  const groups = SIMILAR_GROUPS.map((g) => ({
    label: g.label,
    description: g.description,
    card_ids: g.card_words.map((w) => cardMap.get(w)).filter(Boolean),
  })).filter((g) => g.card_ids.length >= 2);

  if (groups.length > 0) {
    const { error: groupError } = await supabase
      .from('similar_kanji_groups')
      .insert(groups);
    if (groupError) {
      console.warn('유사 한자 그룹 삽입 실패 (이미 존재할 수 있음):', groupError.message);
    } else {
      console.log(`✅ 유사 한자 그룹 ${groups.length}개 삽입 완료`);
    }
  }

  console.log('🎉 N5 시드 완료!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('시드 오류:', err);
  process.exit(1);
});
