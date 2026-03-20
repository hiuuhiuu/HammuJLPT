/**
 * N3 카드 시드 데이터 (한자 + 어휘 + 표현)
 * 실행: npm run seed:n3 --prefix apps/backend
 */
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const N3_KANJI = [
  // ── 기존 7개 ──
  { word: '複', readings: ['ふく'], meanings: ['복잡', '여러'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '衤', stroke_count: 14, examples: [{ sentence: '複雑な問題。', translation: '복잡한 문제.' }] },
  { word: '論', readings: ['ろん'], meanings: ['논하다', '논문'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '言', stroke_count: 15, examples: [{ sentence: '意見を論じる。', translation: '의견을 논하다.' }] },
  { word: '確', readings: ['かく', 'たし(かめる)', 'たし(か)'], meanings: ['확인하다', '확실하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '石', stroke_count: 15, examples: [{ sentence: '事実を確認する。', translation: '사실을 확인하다.' }] },
  { word: '影', readings: ['えい', 'かげ'], meanings: ['그림자', '영향'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '彡', stroke_count: 15, examples: [{ sentence: '影響を与える。', translation: '영향을 주다.' }] },
  { word: '責', readings: ['せき', 'せ(める)'], meanings: ['책임', '꾸짖다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '貝', stroke_count: 11, examples: [{ sentence: '責任を取る。', translation: '책임을 지다.' }] },
  { word: '増', readings: ['ぞう', 'ふ(える)', 'ふ(やす)'], meanings: ['증가하다', '늘다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '土', stroke_count: 14, examples: [{ sentence: '人口が増える。', translation: '인구가 늘다.' }] },
  { word: '減', readings: ['げん', 'へ(る)', 'へ(らす)'], meanings: ['감소하다', '줄다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '氵', stroke_count: 12, examples: [{ sentence: '体重が減る。', translation: '체중이 줄다.' }] },

  // ── 신규 23개 ──
  { word: '感', readings: ['かん', 'かん(じる)'], meanings: ['느끼다', '감각'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '心', stroke_count: 13, examples: [{ sentence: '感動を感じる。', translation: '감동을 느끼다.' }] },
  { word: '待', readings: ['たい', 'ま(つ)'], meanings: ['기다리다', '대기'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '彳', stroke_count: 9, examples: [{ sentence: 'バスを待つ。', translation: '버스를 기다리다.' }] },
  { word: '予', readings: ['よ', 'あらかじ(め)'], meanings: ['미리', '예정'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '亅', stroke_count: 4, examples: [{ sentence: '予定を立てる。', translation: '예정을 세우다.' }] },
  { word: '申', readings: ['しん', 'もう(す)'], meanings: ['말씀드리다', '신청'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '田', stroke_count: 5, examples: [{ sentence: '申し込みをする。', translation: '신청을 하다.' }] },
  { word: '覚', readings: ['かく', 'おぼ(える)', 'さ(める)'], meanings: ['기억하다', '깨닫다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '見', stroke_count: 12, examples: [{ sentence: '漢字を覚える。', translation: '한자를 외우다.' }] },
  { word: '最', readings: ['さい', 'もっと(も)'], meanings: ['가장', '최고'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '日', stroke_count: 12, examples: [{ sentence: '最高の結果を出す。', translation: '최고의 결과를 내다.' }] },
  { word: '残', readings: ['ざん', 'のこ(る)', 'のこ(す)'], meanings: ['남다', '나머지'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '歹', stroke_count: 10, examples: [{ sentence: '食べ物が残る。', translation: '음식이 남다.' }] },
  { word: '始', readings: ['し', 'はじ(める)', 'はじ(まる)'], meanings: ['시작하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '女', stroke_count: 8, examples: [{ sentence: '仕事を始める。', translation: '일을 시작하다.' }] },
  { word: '終', readings: ['しゅう', 'お(わる)', 'お(える)'], meanings: ['끝나다', '마치다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '糸', stroke_count: 11, examples: [{ sentence: '授業が終わる。', translation: '수업이 끝나다.' }] },
  { word: '続', readings: ['ぞく', 'つづ(く)', 'つづ(ける)'], meanings: ['계속하다', '이어지다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '糸', stroke_count: 13, examples: [{ sentence: '雨が続く。', translation: '비가 계속되다.' }] },
  { word: '連', readings: ['れん', 'つ(れる)', 'つら(なる)'], meanings: ['연결', '데리다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '辶', stroke_count: 10, examples: [{ sentence: '子供を連れていく。', translation: '아이를 데리고 가다.' }] },
  { word: '守', readings: ['しゅ', 'まも(る)', 'も(り)'], meanings: ['지키다', '수비'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '宀', stroke_count: 6, examples: [{ sentence: 'ルールを守る。', translation: '규칙을 지키다.' }] },
  { word: '配', readings: ['はい', 'くば(る)'], meanings: ['배달하다', '나눠주다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '酉', stroke_count: 10, examples: [{ sentence: 'プリントを配る。', translation: '프린트를 나눠주다.' }] },
  { word: '親', readings: ['しん', 'おや', 'した(しい)'], meanings: ['부모', '친하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '見', stroke_count: 16, examples: [{ sentence: '親と話す。', translation: '부모와 이야기하다.' }] },
  { word: '急', readings: ['きゅう', 'いそ(ぐ)'], meanings: ['급하다', '서두르다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '心', stroke_count: 9, examples: [{ sentence: '急いで行く。', translation: '서둘러 가다.' }] },
  { word: '集', readings: ['しゅう', 'あつ(める)', 'あつ(まる)'], meanings: ['모으다', '모이다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '隹', stroke_count: 12, examples: [{ sentence: '切手を集める。', translation: '우표를 모으다.' }] },
  { word: '笑', readings: ['しょう', 'わら(う)', 'え(む)'], meanings: ['웃다', '미소 짓다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '竹', stroke_count: 10, examples: [{ sentence: '声を出して笑う。', translation: '소리 내어 웃다.' }] },
  { word: '怒', readings: ['ど', 'おこ(る)', 'いか(る)'], meanings: ['화나다', '분노'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '心', stroke_count: 9, examples: [{ sentence: '失敗して怒る。', translation: '실패해서 화내다.' }] },
  { word: '泣', readings: ['きゅう', 'な(く)'], meanings: ['울다', '눈물'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '氵', stroke_count: 8, examples: [{ sentence: '悲しくて泣く。', translation: '슬퍼서 울다.' }] },
  { word: '困', readings: ['こん', 'こま(る)'], meanings: ['곤란하다', '어렵다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '囗', stroke_count: 7, examples: [{ sentence: '困った問題だ。', translation: '곤란한 문제다.' }] },
  { word: '疲', readings: ['ひ', 'つか(れる)'], meanings: ['피곤하다', '지치다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '疒', stroke_count: 10, examples: [{ sentence: '仕事で疲れる。', translation: '일로 지치다.' }] },
  { word: '調', readings: ['ちょう', 'しら(べる)', 'ととの(う)'], meanings: ['조사하다', '조정하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '言', stroke_count: 15, examples: [{ sentence: '状況を調べる。', translation: '상황을 조사하다.' }] },
  { word: '勝', readings: ['しょう', 'か(つ)'], meanings: ['이기다', '승리'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'kanji', radical: '力', stroke_count: 12, examples: [{ sentence: '試合に勝つ。', translation: '시합에서 이기다.' }] },
];

const N3_VOCAB = [
  // ── 기존 20개 ──
  { word: '複雑', readings: ['ふくざつ'], meanings: ['복잡하다', '복잡'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'この問題は複雑です。', translation: '이 문제는 복잡합니다.' }] },
  { word: '確認する', readings: ['かくにんする'], meanings: ['확인하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '予約を確認しました。', translation: '예약을 확인했습니다.' }] },
  { word: '影響', readings: ['えいきょう'], meanings: ['영향'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '環境に影響を与えます。', translation: '환경에 영향을 줍니다.' }] },
  { word: '責任', readings: ['せきにん'], meanings: ['책임'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '責任を感じます。', translation: '책임감을 느낍니다.' }] },
  { word: '状況', readings: ['じょうきょう'], meanings: ['상황', '형편'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '現在の状況を説明します。', translation: '현재 상황을 설명합니다.' }] },
  { word: '目的', readings: ['もくてき'], meanings: ['목적', '목표'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '旅行の目的は何ですか。', translation: '여행의 목적은 무엇입니까?' }] },
  { word: '理由', readings: ['りゆう'], meanings: ['이유'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '遅刻の理由を教えてください。', translation: '지각한 이유를 알려주세요.' }] },
  { word: '意見', readings: ['いけん'], meanings: ['의견'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '意見を言ってください。', translation: '의견을 말해 주세요.' }] },
  { word: '関係', readings: ['かんけい'], meanings: ['관계'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '良い関係を築きます。', translation: '좋은 관계를 쌓습니다.' }] },
  { word: '問題', readings: ['もんだい'], meanings: ['문제'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '問題を解決します。', translation: '문제를 해결합니다.' }] },
  { word: '解決する', readings: ['かいけつする'], meanings: ['해결하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '問題を解決しました。', translation: '문제를 해결했습니다.' }] },
  { word: '努力する', readings: ['どりょくする'], meanings: ['노력하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '毎日努力しています。', translation: '매일 노력하고 있습니다.' }] },
  { word: '成功する', readings: ['せいこうする'], meanings: ['성공하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '試験に成功しました。', translation: '시험에 성공했습니다.' }] },
  { word: '失敗する', readings: ['しっぱいする'], meanings: ['실패하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '実験が失敗しました。', translation: '실험이 실패했습니다.' }] },
  { word: '比較する', readings: ['ひかくする'], meanings: ['비교하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '二つの商品を比較します。', translation: '두 상품을 비교합니다.' }] },
  { word: '環境', readings: ['かんきょう'], meanings: ['환경'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '環境を守りましょう。', translation: '환경을 지킵시다.' }] },
  { word: '政治', readings: ['せいじ'], meanings: ['정치'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '政治に興味があります。', translation: '정치에 관심이 있습니다.' }] },
  { word: '経済', readings: ['けいざい'], meanings: ['경제'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '経済が発展しています。', translation: '경제가 발전하고 있습니다.' }] },
  { word: '表現する', readings: ['ひょうげんする'], meanings: ['표현하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '気持ちを表現します。', translation: '감정을 표현합니다.' }] },
  { word: '判断する', readings: ['はんだんする'], meanings: ['판단하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '状況を判断します。', translation: '상황을 판단합니다.' }] },

  // ── 신규 감정/기분 (13개) ──
  { word: '嬉しい', readings: ['うれしい'], meanings: ['기쁘다', '반갑다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '合格して嬉しいです。', translation: '합격해서 기쁩니다.' }] },
  { word: '悲しい', readings: ['かなしい'], meanings: ['슬프다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '別れが悲しいです。', translation: '이별이 슬픕니다.' }] },
  { word: '寂しい', readings: ['さびしい'], meanings: ['외롭다', '쓸쓸하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '一人で寂しいです。', translation: '혼자라서 외롭습니다.' }] },
  { word: '怖い', readings: ['こわい'], meanings: ['무섭다', '두렵다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '暗い道が怖いです。', translation: '어두운 길이 무섭습니다.' }] },
  { word: '恥ずかしい', readings: ['はずかしい'], meanings: ['부끄럽다', '창피하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '間違えて恥ずかしいです。', translation: '실수해서 부끄럽습니다.' }] },
  { word: '緊張する', readings: ['きんちょうする'], meanings: ['긴장하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '発表の前に緊張します。', translation: '발표 전에 긴장합니다.' }] },
  { word: '安心する', readings: ['あんしんする'], meanings: ['안심하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '連絡が来て安心しました。', translation: '연락이 와서 안심했습니다.' }] },
  { word: '心配する', readings: ['しんぱいする'], meanings: ['걱정하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '友達のことが心配です。', translation: '친구가 걱정됩니다.' }] },
  { word: '驚く', readings: ['おどろく'], meanings: ['놀라다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'サプライズに驚きました。', translation: '깜짝 선물에 놀랐습니다.' }] },
  { word: '感動する', readings: ['かんどうする'], meanings: ['감동하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '映画を見て感動しました。', translation: '영화를 보고 감동했습니다.' }] },
  { word: '怒る', readings: ['おこる'], meanings: ['화내다', '화나다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'ミスをして怒られました。', translation: '실수를 해서 혼났습니다.' }] },
  { word: '喜ぶ', readings: ['よろこぶ'], meanings: ['기뻐하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'プレゼントに喜びます。', translation: '선물에 기뻐합니다.' }] },
  { word: '笑う', readings: ['わらう'], meanings: ['웃다', '웃음'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '冗談を言って笑う。', translation: '농담을 해서 웃다.' }] },

  // ── 신규 동사/행동 (20개) ──
  { word: '連絡する', readings: ['れんらくする'], meanings: ['연락하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '後で連絡します。', translation: '나중에 연락할게요.' }] },
  { word: '集まる', readings: ['あつまる'], meanings: ['모이다', '집합하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '駅前に集まりましょう。', translation: '역 앞에 모입시다.' }] },
  { word: '調べる', readings: ['しらべる'], meanings: ['조사하다', '찾아보다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'インターネットで調べます。', translation: '인터넷으로 찾아봅니다.' }] },
  { word: '守る', readings: ['まもる'], meanings: ['지키다', '보호하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '約束を守ります。', translation: '약속을 지킵니다.' }] },
  { word: '配る', readings: ['くばる'], meanings: ['나눠주다', '배포하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '資料を配ります。', translation: '자료를 나눠줍니다.' }] },
  { word: '続ける', readings: ['つづける'], meanings: ['계속하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '練習を続けます。', translation: '연습을 계속합니다.' }] },
  { word: '急ぐ', readings: ['いそぐ'], meanings: ['서두르다', '급하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '時間がないので急ぎます。', translation: '시간이 없어서 서두릅니다.' }] },
  { word: '覚える', readings: ['おぼえる'], meanings: ['외우다', '기억하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '単語を覚えます。', translation: '단어를 외웁니다.' }] },
  { word: '残す', readings: ['のこす'], meanings: ['남기다', '두고 가다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'メッセージを残します。', translation: '메시지를 남깁니다.' }] },
  { word: '伝える', readings: ['つたえる'], meanings: ['전달하다', '알리다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '気持ちを伝えます。', translation: '마음을 전달합니다.' }] },
  { word: '相談する', readings: ['そうだんする'], meanings: ['상담하다', '의논하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '先生に相談します。', translation: '선생님께 상담합니다.' }] },
  { word: '報告する', readings: ['ほうこくする'], meanings: ['보고하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '結果を報告します。', translation: '결과를 보고합니다.' }] },
  { word: '提案する', readings: ['ていあんする'], meanings: ['제안하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '新しい計画を提案します。', translation: '새로운 계획을 제안합니다.' }] },
  { word: '申し込む', readings: ['もうしこむ'], meanings: ['신청하다', '지원하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'セミナーに申し込みます。', translation: '세미나에 신청합니다.' }] },
  { word: '断る', readings: ['ことわる'], meanings: ['거절하다', '사양하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '誘いを断りました。', translation: '권유를 거절했습니다.' }] },
  { word: '勝つ', readings: ['かつ'], meanings: ['이기다', '승리하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '試合に勝ちました。', translation: '시합에서 이겼습니다.' }] },
  { word: '負ける', readings: ['まける'], meanings: ['지다', '패배하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '競争に負けました。', translation: '경쟁에서 졌습니다.' }] },
  { word: '疲れる', readings: ['つかれる'], meanings: ['피곤하다', '지치다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '長い旅で疲れました。', translation: '긴 여행으로 지쳤습니다.' }] },
  { word: '困る', readings: ['こまる'], meanings: ['곤란하다', '어렵다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '道に迷って困りました。', translation: '길을 잃어서 곤란했습니다.' }] },
  { word: '泣く', readings: ['なく'], meanings: ['울다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '映画を見て泣きました。', translation: '영화를 보고 울었습니다.' }] },

  // ── 신규 시간/계획 (9개) ──
  { word: '予定', readings: ['よてい'], meanings: ['예정', '계획'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '今週の予定を教えてください。', translation: '이번 주 예정을 알려주세요.' }] },
  { word: '予約する', readings: ['よやくする'], meanings: ['예약하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'レストランを予約しました。', translation: '레스토랑을 예약했습니다.' }] },
  { word: '予想する', readings: ['よそうする'], meanings: ['예상하다', '예측하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '結果を予想します。', translation: '결과를 예상합니다.' }] },
  { word: '最近', readings: ['さいきん'], meanings: ['최근', '요즘'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '最近、忙しいですか。', translation: '요즘 바쁘세요?' }] },
  { word: '最後', readings: ['さいご'], meanings: ['마지막', '최후'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '最後まで頑張ります。', translation: '끝까지 노력합니다.' }] },
  { word: '最初', readings: ['さいしょ'], meanings: ['처음', '최초'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '最初から始めましょう。', translation: '처음부터 시작합시다.' }] },
  { word: '以前', readings: ['いぜん'], meanings: ['이전', '예전'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '以前、ここに住んでいました。', translation: '예전에 여기 살았습니다.' }] },
  { word: '以後', readings: ['いご'], meanings: ['이후', '앞으로'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '今日以後、気をつけます。', translation: '오늘 이후로 조심하겠습니다.' }] },
  { word: '途中', readings: ['とちゅう'], meanings: ['도중', '중간'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '帰る途中で電話しました。', translation: '귀가하는 도중에 전화했습니다.' }] },

  // ── 신규 형용사/성격 (8개) ──
  { word: '厳しい', readings: ['きびしい'], meanings: ['엄격하다', '심하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '先生は厳しいです。', translation: '선생님은 엄격합니다.' }] },
  { word: '優しい', readings: ['やさしい'], meanings: ['친절하다', '상냥하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '彼女は優しい人です。', translation: '그녀는 상냥한 사람입니다.' }] },
  { word: '正直な', readings: ['しょうじきな'], meanings: ['솔직한', '정직한'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '正直な意見を言います。', translation: '솔직한 의견을 말합니다.' }] },
  { word: '真面目な', readings: ['まじめな'], meanings: ['성실한', '진지한'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '真面目に取り組みます。', translation: '성실하게 임합니다.' }] },
  { word: '丁寧な', readings: ['ていねいな'], meanings: ['정중한', '꼼꼼한'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '丁寧な言葉を使います。', translation: '정중한 말을 사용합니다.' }] },
  { word: '親切な', readings: ['しんせつな'], meanings: ['친절한'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '親切にしてくれました。', translation: '친절하게 해줬습니다.' }] },
  { word: '賢い', readings: ['かしこい'], meanings: ['현명하다', '영리하다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '賢い選択をします。', translation: '현명한 선택을 합니다.' }] },
  { word: '急な', readings: ['きゅうな'], meanings: ['갑작스러운', '급한'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '急な用事ができました。', translation: '갑작스러운 볼일이 생겼습니다.' }] },

  // ── 신규 사회/문화 (8개) ──
  { word: '社会', readings: ['しゃかい'], meanings: ['사회'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '社会のために働きます。', translation: '사회를 위해 일합니다.' }] },
  { word: '文化', readings: ['ぶんか'], meanings: ['문화'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '日本の文化を勉強します。', translation: '일본 문화를 공부합니다.' }] },
  { word: '歴史', readings: ['れきし'], meanings: ['역사'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '歴史を学ぶことが大切です。', translation: '역사를 배우는 것이 중요합니다.' }] },
  { word: '法律', readings: ['ほうりつ'], meanings: ['법률', '법'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '法律を守りましょう。', translation: '법률을 지킵시다.' }] },
  { word: '制度', readings: ['せいど'], meanings: ['제도', '시스템'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '教育制度が変わります。', translation: '교육 제도가 바뀝니다.' }] },
  { word: '国際的', readings: ['こくさいてき'], meanings: ['국제적'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '国際的な問題を話し合います。', translation: '국제적인 문제를 논의합니다.' }] },
  { word: '地域', readings: ['ちいき'], meanings: ['지역', '지구'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '地域の人と協力します。', translation: '지역 사람들과 협력합니다.' }] },
  { word: '地方', readings: ['ちほう'], meanings: ['지방', '지역'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '地方に引っ越しました。', translation: '지방으로 이사했습니다.' }] },

  // ── 신규 건강 (4개) ──
  { word: '健康', readings: ['けんこう'], meanings: ['건강'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '健康のために運動します。', translation: '건강을 위해 운동합니다.' }] },
  { word: '体力', readings: ['たいりょく'], meanings: ['체력', '힘'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '体力をつけたいです。', translation: '체력을 키우고 싶습니다.' }] },
  { word: '症状', readings: ['しょうじょう'], meanings: ['증상', '증세'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '症状を医者に説明します。', translation: '증상을 의사에게 설명합니다.' }] },
  { word: '回復する', readings: ['かいふくする'], meanings: ['회복하다', '낫다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '病気から回復しました。', translation: '병에서 회복했습니다.' }] },

  // ── 신규 일반/추상 (3개) ──
  { word: '個人', readings: ['こじん'], meanings: ['개인'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '個人情報を守ります。', translation: '개인정보를 보호합니다.' }] },
  { word: '必要な', readings: ['ひつような'], meanings: ['필요한', '필수적인'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '必要な書類を準備します。', translation: '필요한 서류를 준비합니다.' }] },
  { word: '重要な', readings: ['じゅうような'], meanings: ['중요한', '중대한'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '重要な会議があります。', translation: '중요한 회의가 있습니다.' }] },
];

const N3_EXPRESSIONS = [
  { word: 'ところで', readings: ['ところで'], meanings: ['그런데', '그나저나'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: 'ところで、週末の予定は？', translation: '그런데, 주말 계획은?' }] },
  { word: 'そのうちに', readings: ['そのうちに'], meanings: ['머지않아', '조만간'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: 'そのうちに会いましょう。', translation: '조만간 만납시다.' }] },
  { word: 'おかげさまで', readings: ['おかげさまで'], meanings: ['덕분에'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: 'おかげさまで元気です。', translation: '덕분에 건강합니다.' }] },
  { word: 'ご苦労様でした', readings: ['ごくろうさまでした'], meanings: ['수고하셨습니다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: '今日もご苦労様でした。', translation: '오늘도 수고하셨습니다.' }] },
  { word: '失礼します', readings: ['しつれいします'], meanings: ['실례합니다', '먼저 실례하겠습니다'], cert_level: 'N3', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: 'お先に失礼します。', translation: '먼저 실례하겠습니다.' }] },
];

const ALL_N3 = [...N3_KANJI, ...N3_VOCAB, ...N3_EXPRESSIONS];

async function seedN3() {
  console.log('N3 카드 시딩 시작...');

  const { data: existing } = await supabase
    .from('cards')
    .select('word')
    .eq('cert_level', 'N3')
    .eq('cert_type', 'JLPT');

  const existingSet = new Set((existing ?? []).map((c: any) => c.word));
  const newCards = ALL_N3.filter((c) => !existingSet.has(c.word));

  if (newCards.length === 0) {
    console.log('이미 모든 N3 카드가 존재합니다.');
    return;
  }

  console.log(`기존: ${existingSet.size}개, 신규: ${newCards.length}개`);

  const { data, error } = await supabase.from('cards').insert(newCards).select('id');
  if (error) {
    console.error('오류:', error.message);
    process.exit(1);
  }
  console.log(`✅ N3 카드 ${data?.length}개 삽입 완료`);
  console.log(`   - 한자: ${ALL_N3.filter(c => c.word_type === 'kanji').length}개`);
  console.log(`   - 어휘: ${ALL_N3.filter(c => c.word_type === 'vocab').length}개`);
  console.log(`   - 표현: ${ALL_N3.filter(c => c.word_type === 'expression').length}개`);
}

seedN3().then(() => process.exit(0));
