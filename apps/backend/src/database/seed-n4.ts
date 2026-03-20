/**
 * N4 카드 시드 데이터 (한자 + 어휘 + 표현)
 * 실행: npm run seed:n4 --prefix apps/backend
 */
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

// ─── N4 한자 카드 ──────────────────────────────────────────────
const N4_KANJI = [
  // 이미 DB에 있는 카드 (중복 방지용 — seed 스크립트가 자동 스킵)
  { word: '送', readings: ['そう', 'おく(る)'], meanings: ['보내다', '전송'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '辶', stroke_count: 9, examples: [{ sentence: '荷物を送る。', translation: '짐을 보내다.' }] },
  { word: '返', readings: ['へん', 'かえ(す)', 'かえ(る)'], meanings: ['돌려주다', '반환'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '辶', stroke_count: 7, examples: [{ sentence: '本を返す。', translation: '책을 반납하다.' }] },
  { word: '集', readings: ['しゅう', 'あつ(める)', 'あつ(まる)'], meanings: ['모으다', '집합'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '隹', stroke_count: 12, examples: [{ sentence: '切手を集める。', translation: '우표를 모으다.' }] },
  { word: '配', readings: ['はい', 'くば(る)'], meanings: ['배달하다', '나누다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '酉', stroke_count: 10, examples: [{ sentence: '新聞を配る。', translation: '신문을 배달하다.' }] },
  { word: '注', readings: ['ちゅう', 'そそ(ぐ)'], meanings: ['주의', '붓다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '氵', stroke_count: 8, examples: [{ sentence: '注意してください。', translation: '주의하세요.' }] },
  { word: '急', readings: ['きゅう', 'いそ(ぐ)'], meanings: ['급하다', '서두르다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '心', stroke_count: 9, examples: [{ sentence: '急いでください。', translation: '서둘러 주세요.' }] },
  { word: '続', readings: ['ぞく', 'つづ(く)', 'つづ(ける)'], meanings: ['계속하다', '이어지다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '糸', stroke_count: 13, examples: [{ sentence: '勉強を続ける。', translation: '공부를 계속하다.' }] },
  { word: '調', readings: ['ちょう', 'しら(べる)', 'ととの(える)'], meanings: ['조사하다', '조율하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '言', stroke_count: 15, examples: [{ sentence: '意味を調べる。', translation: '의미를 조사하다.' }] },
  { word: '連', readings: ['れん', 'つ(れる)'], meanings: ['연결', '데리다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '辶', stroke_count: 10, examples: [{ sentence: '連絡してください。', translation: '연락해 주세요.' }] },
  { word: '始', readings: ['し', 'はじ(まる)', 'はじ(める)'], meanings: ['시작하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '女', stroke_count: 8, examples: [{ sentence: '授業が始まる。', translation: '수업이 시작된다.' }] },
  { word: '終', readings: ['しゅう', 'お(わる)', 'お(える)'], meanings: ['끝나다', '마치다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '糸', stroke_count: 11, examples: [{ sentence: '仕事が終わる。', translation: '일이 끝나다.' }] },
  { word: '待', readings: ['たい', 'ま(つ)'], meanings: ['기다리다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '彳', stroke_count: 9, examples: [{ sentence: 'バスを待つ。', translation: '버스를 기다리다.' }] },
  { word: '運', readings: ['うん', 'はこ(ぶ)'], meanings: ['운반하다', '운', '운동'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '辶', stroke_count: 12, examples: [{ sentence: '荷物を運ぶ。', translation: '짐을 운반하다.' }] },
  { word: '習', readings: ['しゅう', 'なら(う)'], meanings: ['배우다', '익히다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '羽', stroke_count: 11, examples: [{ sentence: 'ピアノを習う。', translation: '피아노를 배우다.' }] },
  { word: '決', readings: ['けつ', 'き(める)', 'き(まる)'], meanings: ['결정하다', '정하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '氵', stroke_count: 7, examples: [{ sentence: '場所を決める。', translation: '장소를 정하다.' }] },

  // 신규 한자 카드
  { word: '受', readings: ['じゅ', 'う(ける)', 'う(かる)'], meanings: ['받다', '수신', '합격하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '又', stroke_count: 8, examples: [{ sentence: '試験を受ける。', translation: '시험을 보다.' }] },
  { word: '住', readings: ['じゅう', 'す(む)', 'す(まう)'], meanings: ['살다', '거주하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '亻', stroke_count: 7, examples: [{ sentence: '東京に住んでいます。', translation: '도쿄에 살고 있습니다.' }] },
  { word: '働', readings: ['どう', 'はたら(く)'], meanings: ['일하다', '근무하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '亻', stroke_count: 13, examples: [{ sentence: '会社で働いています。', translation: '회사에서 일하고 있습니다.' }] },
  { word: '着', readings: ['ちゃく', 'き(る)', 'つ(く)'], meanings: ['입다', '도착하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '目', stroke_count: 12, examples: [{ sentence: 'コートを着る。', translation: '코트를 입다.' }] },
  { word: '起', readings: ['き', 'お(きる)', 'お(こす)'], meanings: ['일어나다', '일으키다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '走', stroke_count: 10, examples: [{ sentence: '毎朝7時に起きます。', translation: '매일 아침 7시에 일어납니다.' }] },
  { word: '寝', readings: ['しん', 'ね(る)'], meanings: ['자다', '눕다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '宀', stroke_count: 13, examples: [{ sentence: '11時に寝ます。', translation: '11시에 잡니다.' }] },
  { word: '洗', readings: ['せん', 'あら(う)'], meanings: ['씻다', '세탁하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '氵', stroke_count: 9, examples: [{ sentence: '手を洗ってください。', translation: '손을 씻어 주세요.' }] },
  { word: '乗', readings: ['じょう', 'の(る)', 'の(せる)'], meanings: ['타다', '승차하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '丿', stroke_count: 9, examples: [{ sentence: '電車に乗ります。', translation: '전철을 탑니다.' }] },
  { word: '降', readings: ['こう', 'お(りる)', 'ふ(る)'], meanings: ['내리다', '비가 오다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '阜', stroke_count: 10, examples: [{ sentence: '次の駅で降ります。', translation: '다음 역에서 내립니다.' }] },
  { word: '貸', readings: ['たい', 'か(す)'], meanings: ['빌려주다', '대여하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '貝', stroke_count: 12, examples: [{ sentence: '傘を貸してください。', translation: '우산을 빌려주세요.' }] },
  { word: '借', readings: ['しゃく', 'か(りる)'], meanings: ['빌리다', '차용하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '亻', stroke_count: 10, examples: [{ sentence: '図書館で本を借りる。', translation: '도서관에서 책을 빌리다.' }] },
  { word: '歌', readings: ['か', 'うた', 'うた(う)'], meanings: ['노래', '노래하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '欠', stroke_count: 14, examples: [{ sentence: '歌を歌います。', translation: '노래를 부릅니다.' }] },
  { word: '泳', readings: ['えい', 'およ(ぐ)'], meanings: ['수영하다', '헤엄치다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '氵', stroke_count: 8, examples: [{ sentence: 'プールで泳ぎます。', translation: '수영장에서 수영합니다.' }] },
  { word: '走', readings: ['そう', 'はし(る)'], meanings: ['달리다', '뛰다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '走', stroke_count: 7, examples: [{ sentence: '毎朝公園を走ります。', translation: '매일 아침 공원을 달립니다.' }] },
  { word: '止', readings: ['し', 'と(まる)', 'と(める)', 'や(める)'], meanings: ['멈추다', '정지하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '止', stroke_count: 4, examples: [{ sentence: '車が止まった。', translation: '차가 멈췄다.' }] },
  { word: '切', readings: ['せつ', 'き(る)', 'き(れる)'], meanings: ['자르다', '끊다', '절실하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '刀', stroke_count: 4, examples: [{ sentence: '紙を切ります。', translation: '종이를 자릅니다.' }] },
  { word: '意', readings: ['い'], meanings: ['뜻', '의미', '생각'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '心', stroke_count: 13, examples: [{ sentence: '意味を調べる。', translation: '의미를 조사하다.' }] },
  { word: '味', readings: ['み', 'あじ'], meanings: ['맛', '취미', '의미'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '口', stroke_count: 8, examples: [{ sentence: 'この料理は味がいい。', translation: '이 요리는 맛이 좋다.' }] },
  { word: '感', readings: ['かん'], meanings: ['느끼다', '감각', '감동'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '心', stroke_count: 13, examples: [{ sentence: '感謝しています。', translation: '감사하고 있습니다.' }] },
  { word: '旅', readings: ['りょ', 'たび'], meanings: ['여행', '여행하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '方', stroke_count: 10, examples: [{ sentence: '旅行が好きです。', translation: '여행을 좋아합니다.' }] },
  { word: '写', readings: ['しゃ', 'うつ(す)', 'うつ(る)'], meanings: ['복사하다', '사진 찍다', '묘사하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '冖', stroke_count: 5, examples: [{ sentence: '写真を写す。', translation: '사진을 찍다.' }] },
  { word: '医', readings: ['い'], meanings: ['의학', '의사', '치료'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '匚', stroke_count: 7, examples: [{ sentence: '医者に行きます。', translation: '의사에게 갑니다.' }] },
  { word: '院', readings: ['いん'], meanings: ['건물', '병원', '원'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '阜', stroke_count: 10, examples: [{ sentence: '病院に行きました。', translation: '병원에 갔습니다.' }] },
  { word: '転', readings: ['てん', 'ころ(ぶ)', 'ころ(がる)'], meanings: ['구르다', '전환하다', '이사하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '車', stroke_count: 11, examples: [{ sentence: '自転車に乗ります。', translation: '자전거를 탑니다.' }] },
  { word: '落', readings: ['らく', 'お(ちる)', 'お(とす)'], meanings: ['떨어지다', '낙하하다', '불합격'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '艸', stroke_count: 12, examples: [{ sentence: '木から葉が落ちた。', translation: '나무에서 잎이 떨어졌다.' }] },
  { word: '数', readings: ['すう', 'かず', 'かぞ(える)'], meanings: ['수', '숫자', '세다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '攴', stroke_count: 13, examples: [{ sentence: '数を数えます。', translation: '숫자를 셉니다.' }] },
  { word: '度', readings: ['ど', 'たび'], meanings: ['도', '번', '회', '정도'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '广', stroke_count: 9, examples: [{ sentence: 'もう一度言ってください。', translation: '한 번 더 말해 주세요.' }] },
  { word: '記', readings: ['き', 'しる(す)'], meanings: ['기록하다', '기억하다', '기호'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '言', stroke_count: 10, examples: [{ sentence: 'ノートに記録する。', translation: '노트에 기록하다.' }] },
  { word: '引', readings: ['いん', 'ひ(く)', 'ひ(ける)'], meanings: ['당기다', '인용하다', '할인'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '弓', stroke_count: 4, examples: [{ sentence: 'ドアを引いてください。', translation: '문을 당겨 주세요.' }] },
  { word: '押', readings: ['おう', 'お(す)'], meanings: ['누르다', '밀다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '手', stroke_count: 8, examples: [{ sentence: 'ボタンを押してください。', translation: '버튼을 눌러 주세요.' }] },
  { word: '払', readings: ['ふつ', 'はら(う)'], meanings: ['지불하다', '털다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '手', stroke_count: 5, examples: [{ sentence: '現金で払います。', translation: '현금으로 지불합니다.' }] },
  { word: '置', readings: ['ち', 'お(く)'], meanings: ['두다', '놓다', '설치하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '网', stroke_count: 13, examples: [{ sentence: '荷物を置いてください。', translation: '짐을 놓아 주세요.' }] },
  { word: '選', readings: ['せん', 'えら(ぶ)'], meanings: ['선택하다', '고르다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '辶', stroke_count: 15, examples: [{ sentence: '好きな色を選んでください。', translation: '좋아하는 색을 골라 주세요.' }] },
  { word: '違', readings: ['い', 'ちが(う)'], meanings: ['다르다', '틀리다', '위반'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'kanji', radical: '辶', stroke_count: 13, examples: [{ sentence: 'この答えは違います。', translation: '이 답은 틀렸습니다.' }] },
];

// ─── N4 어휘 카드 ──────────────────────────────────────────────
const N4_VOCAB = [
  // 기존 어휘 (중복 스킵용)
  { word: '準備する', readings: ['じゅんびする'], meanings: ['준비하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '試験の準備をします。', translation: '시험 준비를 합니다.' }] },
  { word: '約束', readings: ['やくそく'], meanings: ['약속'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '約束を守ります。', translation: '약속을 지킵니다.' }] },
  { word: '予約', readings: ['よやく'], meanings: ['예약'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'レストランを予約しました。', translation: '레스토랑을 예약했습니다.' }] },
  { word: '説明する', readings: ['せつめいする'], meanings: ['설명하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '使い方を説明します。', translation: '사용법을 설명합니다.' }] },
  { word: '連絡する', readings: ['れんらくする'], meanings: ['연락하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '後で連絡します。', translation: '나중에 연락하겠습니다.' }] },
  { word: '経験', readings: ['けいけん'], meanings: ['경험'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '良い経験になりました。', translation: '좋은 경험이 되었습니다.' }] },
  { word: '親切', readings: ['しんせつ'], meanings: ['친절', '친절하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '彼女はとても親切です。', translation: '그녀는 매우 친절합니다.' }] },
  { word: '大切', readings: ['たいせつ'], meanings: ['소중하다', '중요하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '健康が大切です。', translation: '건강이 중요합니다.' }] },
  { word: '特別', readings: ['とくべつ'], meanings: ['특별', '특별하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '今日は特別な日です。', translation: '오늘은 특별한 날입니다.' }] },
  { word: '習慣', readings: ['しゅうかん'], meanings: ['습관'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '早起きの習慣があります。', translation: '일찍 일어나는 습관이 있습니다.' }] },
  { word: '文化', readings: ['ぶんか'], meanings: ['문화'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '日本の文化を学びます。', translation: '일본 문화를 배웁니다.' }] },
  { word: '社会', readings: ['しゃかい'], meanings: ['사회'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '社会に出ます。', translation: '사회에 나갑니다.' }] },
  { word: '場合', readings: ['ばあい'], meanings: ['경우', '상황'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '急ぎの場合は連絡してください。', translation: '급한 경우에는 연락해 주세요.' }] },
  { word: '困る', readings: ['こまる'], meanings: ['곤란하다', '어렵다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '道に迷って困っています。', translation: '길을 잃어서 곤란합니다.' }] },
  { word: '心配する', readings: ['しんぱいする'], meanings: ['걱정하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '心配しないでください。', translation: '걱정하지 마세요.' }] },
  { word: '安全', readings: ['あんぜん'], meanings: ['안전', '안전하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '安全に気をつけてください。', translation: '안전에 주의하세요.' }] },
  { word: '必要', readings: ['ひつよう'], meanings: ['필요', '필요하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'パスポートが必要です。', translation: '여권이 필요합니다.' }] },
  { word: '変わる', readings: ['かわる'], meanings: ['변하다', '바뀌다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '天気が変わりました。', translation: '날씨가 바뀌었습니다.' }] },
  { word: '増える', readings: ['ふえる'], meanings: ['늘다', '증가하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '学生が増えています。', translation: '학생이 늘고 있습니다.' }] },
  { word: '減る', readings: ['へる'], meanings: ['줄다', '감소하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '体重が減りました。', translation: '체중이 줄었습니다.' }] },

  // ── 신규 어휘 ──
  // 일상 동작
  { word: '運動する', readings: ['うんどうする'], meanings: ['운동하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '毎日運動しています。', translation: '매일 운동하고 있습니다.' }] },
  { word: '料理する', readings: ['りょうりする'], meanings: ['요리하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '夕食を料理します。', translation: '저녁 식사를 요리합니다.' }] },
  { word: '掃除する', readings: ['そうじする'], meanings: ['청소하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '部屋を掃除します。', translation: '방을 청소합니다.' }] },
  { word: '洗濯する', readings: ['せんたくする'], meanings: ['빨래하다', '세탁하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '洗濯物を洗濯します。', translation: '빨랫감을 세탁합니다.' }] },
  { word: '散歩する', readings: ['さんぽする'], meanings: ['산책하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '犬と散歩します。', translation: '개와 산책합니다.' }] },
  { word: '結婚する', readings: ['けっこんする'], meanings: ['결혼하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '来年結婚する予定です。', translation: '내년에 결혼할 예정입니다.' }] },
  { word: '卒業する', readings: ['そつぎょうする'], meanings: ['졸업하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '大学を卒業しました。', translation: '대학교를 졸업했습니다.' }] },
  { word: '入学する', readings: ['にゅうがくする'], meanings: ['입학하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '来年、大学に入学します。', translation: '내년에 대학교에 입학합니다.' }] },
  { word: '引っ越す', readings: ['ひっこす'], meanings: ['이사하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '来月、新しいアパートに引っ越します。', translation: '다음 달에 새 아파트로 이사합니다.' }] },

  // 교통/이동
  { word: '交通', readings: ['こうつう'], meanings: ['교통'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '東京の交通は便利です。', translation: '도쿄의 교통은 편리합니다.' }] },
  { word: '地図', readings: ['ちず'], meanings: ['지도'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '地図を見て道を探します。', translation: '지도를 보고 길을 찾습니다.' }] },
  { word: '方向', readings: ['ほうこう'], meanings: ['방향'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '方向が分かりません。', translation: '방향을 모르겠습니다.' }] },
  { word: '出発する', readings: ['しゅっぱつする'], meanings: ['출발하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '朝8時に出発します。', translation: '아침 8시에 출발합니다.' }] },
  { word: '到着する', readings: ['とうちゃくする'], meanings: ['도착하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '東京に到着しました。', translation: '도쿄에 도착했습니다.' }] },

  // 건강/신체
  { word: '病院', readings: ['びょういん'], meanings: ['병원'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '病院に行きます。', translation: '병원에 갑니다.' }] },
  { word: '薬', readings: ['くすり'], meanings: ['약', '의약품'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '薬を飲みます。', translation: '약을 먹습니다.' }] },
  { word: '熱', readings: ['ねつ'], meanings: ['열', '발열', '열심히'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '熱が出ました。', translation: '열이 났습니다.' }] },
  { word: '気持ち', readings: ['きもち'], meanings: ['기분', '감정', '마음'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '気持ちがいいです。', translation: '기분이 좋습니다.' }] },
  { word: '体調', readings: ['たいちょう'], meanings: ['몸 상태', '컨디션'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '体調が悪いです。', translation: '몸 상태가 좋지 않습니다.' }] },

  // 생활/환경
  { word: '電気', readings: ['でんき'], meanings: ['전기', '전등'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '電気を消してください。', translation: '전기를 꺼 주세요.' }] },
  { word: '水道', readings: ['すいどう'], meanings: ['수도', '상수도'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '水道から水が出ません。', translation: '수도에서 물이 나오지 않습니다.' }] },
  { word: '冷房', readings: ['れいぼう'], meanings: ['냉방', '에어컨'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '冷房をつけてください。', translation: '냉방을 켜 주세요.' }] },
  { word: '暖房', readings: ['だんぼう'], meanings: ['난방', '히터'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '暖房が効いています。', translation: '난방이 잘 됩니다.' }] },
  { word: '環境', readings: ['かんきょう'], meanings: ['환경'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '環境を守りましょう。', translation: '환경을 지킵시다.' }] },

  // 일/직업
  { word: '会議', readings: ['かいぎ'], meanings: ['회의'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '午後から会議があります。', translation: '오후부터 회의가 있습니다.' }] },
  { word: '報告する', readings: ['ほうこくする'], meanings: ['보고하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '上司に報告します。', translation: '상사에게 보고합니다.' }] },
  { word: '給料', readings: ['きゅうりょう'], meanings: ['급료', '월급'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '給料が上がりました。', translation: '월급이 올랐습니다.' }] },
  { word: '休暇', readings: ['きゅうか'], meanings: ['휴가'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '夏休みに旅行します。', translation: '여름 휴가에 여행합니다.' }] },
  { word: '残業する', readings: ['ざんぎょうする'], meanings: ['야근하다', '초과 근무하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '今日は残業です。', translation: '오늘은 야근입니다.' }] },

  // 감정/성격
  { word: '嬉しい', readings: ['うれしい'], meanings: ['기쁘다', '반갑다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '合格して嬉しいです。', translation: '합격해서 기쁩니다.' }] },
  { word: '悲しい', readings: ['かなしい'], meanings: ['슬프다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '別れが悲しいです。', translation: '이별이 슬픕니다.' }] },
  { word: '怒る', readings: ['おこる'], meanings: ['화내다', '화가 나다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '先生が怒りました。', translation: '선생님이 화를 냈습니다.' }] },
  { word: '驚く', readings: ['おどろく'], meanings: ['놀라다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'そのニュースに驚きました。', translation: '그 뉴스에 놀랐습니다.' }] },
  { word: '恥ずかしい', readings: ['はずかしい'], meanings: ['부끄럽다', '창피하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '間違えて恥ずかしかった。', translation: '틀려서 창피했다.' }] },

  // 쇼핑/돈
  { word: '値段', readings: ['ねだん'], meanings: ['가격', '값'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この値段は高いですか。', translation: '이 가격은 비쌉니까?' }] },
  { word: '割引', readings: ['わりびき'], meanings: ['할인', '세일'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '10%割引になります。', translation: '10% 할인이 됩니다.' }] },
  { word: '領収書', readings: ['りょうしゅうしょ'], meanings: ['영수증'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '領収書をください。', translation: '영수증을 주세요.' }] },
  { word: '貯金する', readings: ['ちょきんする'], meanings: ['저금하다', '저축하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '毎月貯金しています。', translation: '매달 저금하고 있습니다.' }] },

  // 여행/외국
  { word: '旅行', readings: ['りょこう'], meanings: ['여행'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '海外旅行が好きです。', translation: '해외여행을 좋아합니다.' }] },
  { word: '外国', readings: ['がいこく'], meanings: ['외국', '해외'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '外国に住みたいです。', translation: '외국에 살고 싶습니다.' }] },
  { word: 'パスポート', readings: ['ぱすぽーと'], meanings: ['여권'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'パスポートを見せてください。', translation: '여권을 보여 주세요.' }] },
  { word: 'ホテル', readings: ['ほてる'], meanings: ['호텔'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'ホテルを予約しました。', translation: '호텔을 예약했습니다.' }] },

  // 표현/관용구
  { word: '気をつける', readings: ['きをつける'], meanings: ['조심하다', '주의하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: '交通事故に気をつけてください。', translation: '교통사고에 주의하세요.' }] },
  { word: 'お世話になる', readings: ['おせわになる'], meanings: ['신세를 지다', '도움을 받다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: 'いつもお世話になっています。', translation: '항상 신세를 지고 있습니다.' }] },
  { word: 'よろしくお願いします', readings: ['よろしくおねがいします'], meanings: ['잘 부탁드립니다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: 'これからもよろしくお願いします。', translation: '앞으로도 잘 부탁드립니다.' }] },
  { word: 'お疲れ様', readings: ['おつかれさま'], meanings: ['수고하셨습니다', '고생하셨습니다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: 'お疲れ様でした。', translation: '수고하셨습니다.' }] },
  { word: 'いただきます', readings: ['いただきます'], meanings: ['잘 먹겠습니다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: 'ごはんの前にいただきますと言います。', translation: '밥 먹기 전에 잘 먹겠습니다라고 말합니다.' }] },
  { word: 'ごちそうさま', readings: ['ごちそうさま'], meanings: ['잘 먹었습니다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: 'ごちそうさまでした。', translation: '잘 먹었습니다.' }] },

  // 사회/교육
  { word: '政治', readings: ['せいじ'], meanings: ['정치'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '政治に興味があります。', translation: '정치에 관심이 있습니다.' }] },
  { word: '経済', readings: ['けいざい'], meanings: ['경제'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '経済が発展しています。', translation: '경제가 발전하고 있습니다.' }] },
  { word: '教育', readings: ['きょういく'], meanings: ['교육'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '教育は大切です。', translation: '교육은 중요합니다.' }] },
  { word: '研究する', readings: ['けんきゅうする'], meanings: ['연구하다'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '大学で研究しています。', translation: '대학에서 연구하고 있습니다.' }] },
  { word: '試験', readings: ['しけん'], meanings: ['시험', '테스트'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '明日、試験があります。', translation: '내일 시험이 있습니다.' }] },

  // 자연/날씨
  { word: '季節', readings: ['きせつ'], meanings: ['계절'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '日本には四つの季節があります。', translation: '일본에는 네 개의 계절이 있습니다.' }] },
  { word: '台風', readings: ['たいふう'], meanings: ['태풍'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '台風が来ています。', translation: '태풍이 오고 있습니다.' }] },
  { word: '地震', readings: ['じしん'], meanings: ['지진'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '地震が起きました。', translation: '지진이 발생했습니다.' }] },
  { word: '天気予報', readings: ['てんきよほう'], meanings: ['일기예보'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '天気予報を見ます。', translation: '일기예보를 봅니다.' }] },

  // 통신/미디어
  { word: 'メール', readings: ['めーる'], meanings: ['이메일', '메일'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'メールを送ります。', translation: '이메일을 보냅니다.' }] },
  { word: 'インターネット', readings: ['いんたーねっと'], meanings: ['인터넷'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'インターネットで調べます。', translation: '인터넷으로 검색합니다.' }] },
  { word: 'ニュース', readings: ['にゅーす'], meanings: ['뉴스'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '毎朝ニュースを見ます。', translation: '매일 아침 뉴스를 봅니다.' }] },

  // 음식/요리
  { word: '材料', readings: ['ざいりょう'], meanings: ['재료', '식재료'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '料理の材料を買います。', translation: '요리 재료를 삽니다.' }] },
  { word: '味噌', readings: ['みそ'], meanings: ['된장', '미소'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '味噌汁を作ります。', translation: '된장국을 만듭니다.' }] },
  { word: 'お菓子', readings: ['おかし'], meanings: ['과자', '간식'], cert_level: 'N4', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'お菓子が好きです。', translation: '과자를 좋아합니다.' }] },
];

const ALL_N4 = [...N4_KANJI, ...N4_VOCAB];

async function seedN4() {
  console.log('N4 카드 시딩 시작...');

  const { data: existing } = await supabase
    .from('cards')
    .select('word')
    .eq('cert_level', 'N4')
    .eq('cert_type', 'JLPT');

  const existingSet = new Set((existing ?? []).map((c: any) => c.word));
  const newCards = ALL_N4.filter((c) => !existingSet.has(c.word));

  if (newCards.length === 0) {
    console.log('✅ 이미 모든 N4 카드가 존재합니다.');
    return;
  }

  console.log(`신규 카드 ${newCards.length}개 삽입 중...`);
  const { data, error } = await supabase.from('cards').insert(newCards).select('id');
  if (error) {
    console.error('오류:', error.message);
    process.exit(1);
  }
  console.log(`✅ N4 카드 ${data?.length}개 삽입 완료`);
  console.log(`   총 N4 카드: ${(existing?.length ?? 0) + (data?.length ?? 0)}개`);
}

seedN4().then(() => process.exit(0));
