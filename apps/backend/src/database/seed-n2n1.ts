/**
 * N2/N1 카드 시드 데이터 (한자 + 어휘 + 표현)
 * 실행: npm run seed:n2n1 --prefix apps/backend
 */
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

// ════════════════════════════════════════════════════════
//  N2 데이터
// ════════════════════════════════════════════════════════

const N2_KANJI = [
  // ── 기존 4개 ──
  { word: '概', readings: ['がい'], meanings: ['개요', '대략'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '木', stroke_count: 14, examples: [{ sentence: '概要を説明する。', translation: '개요를 설명하다.' }] },
  { word: '傾', readings: ['けい', 'かたむ(く)'], meanings: ['기울다', '경향'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '人', stroke_count: 13, examples: [{ sentence: '傾向がある。', translation: '경향이 있다.' }] },
  { word: '貢', readings: ['こう', 'みつ(ぐ)'], meanings: ['공헌', '바치다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '貝', stroke_count: 10, examples: [{ sentence: '社会に貢献する。', translation: '사회에 공헌하다.' }] },
  { word: '握', readings: ['あく', 'にぎ(る)'], meanings: ['쥐다', '파악'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '手', stroke_count: 12, examples: [{ sentence: '手を握る。', translation: '손을 쥐다.' }] },

  // ── 신규 16개 ──
  { word: '縮', readings: ['しゅく', 'ちぢ(む)', 'ちぢ(める)'], meanings: ['줄다', '축소하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '糸', stroke_count: 17, examples: [{ sentence: '距離が縮まる。', translation: '거리가 줄어들다.' }] },
  { word: '騒', readings: ['そう', 'さわ(ぐ)'], meanings: ['소란스럽다', '떠들다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '馬', stroke_count: 18, examples: [{ sentence: '騒がしい場所。', translation: '소란스러운 장소.' }] },
  { word: '携', readings: ['けい', 'たずさ(える)'], meanings: ['지니다', '종사하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '手', stroke_count: 13, examples: [{ sentence: '携帯電話を持つ。', translation: '휴대폰을 갖다.' }] },
  { word: '雇', readings: ['こ', 'やと(う)'], meanings: ['고용하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '隹', stroke_count: 12, examples: [{ sentence: 'アルバイトを雇う。', translation: '아르바이트를 고용하다.' }] },
  { word: '拒', readings: ['きょ', 'こば(む)'], meanings: ['거부하다', '거절하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '手', stroke_count: 8, examples: [{ sentence: '要求を拒む。', translation: '요구를 거부하다.' }] },
  { word: '克', readings: ['こく'], meanings: ['극복하다', '이기다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '儿', stroke_count: 7, examples: [{ sentence: '困難を克服する。', translation: '어려움을 극복하다.' }] },
  { word: '干', readings: ['かん', 'ほ(す)', 'ひ(る)'], meanings: ['말리다', '건조'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '干', stroke_count: 3, examples: [{ sentence: '洗濯物を干す。', translation: '빨래를 널다.' }] },
  { word: '抵', readings: ['てい'], meanings: ['저항하다', '대항'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '手', stroke_count: 8, examples: [{ sentence: '抵抗を示す。', translation: '저항을 보이다.' }] },
  { word: '潤', readings: ['じゅん', 'うるお(う)', 'うるお(す)'], meanings: ['적시다', '윤택하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '氵', stroke_count: 15, examples: [{ sentence: '生活が潤う。', translation: '생활이 윤택해지다.' }] },
  { word: '緩', readings: ['かん', 'ゆる(い)', 'ゆる(む)'], meanings: ['느슨하다', '완화하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '糸', stroke_count: 15, examples: [{ sentence: '規制が緩む。', translation: '규제가 느슨해지다.' }] },
  { word: '露', readings: ['ろ', 'つゆ', 'あらわ(れる)'], meanings: ['드러나다', '이슬'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '雨', stroke_count: 21, examples: [{ sentence: '秘密が露見する。', translation: '비밀이 드러나다.' }] },
  { word: '滞', readings: ['たい', 'とどこお(る)'], meanings: ['정체하다', '체류'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '氵', stroke_count: 13, examples: [{ sentence: '渋滞で遅れる。', translation: '정체로 늦어지다.' }] },
  { word: '繁', readings: ['はん', 'しげ(る)'], meanings: ['번성하다', '번창하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '糸', stroke_count: 17, examples: [{ sentence: '繁盛している店。', translation: '번창하는 가게.' }] },
  { word: '奮', readings: ['ふん', 'ふる(う)'], meanings: ['분발하다', '떨치다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '大', stroke_count: 16, examples: [{ sentence: '奮発して買う。', translation: '큰맘 먹고 사다.' }] },
  { word: '阻', readings: ['そ', 'はば(む)'], meanings: ['막다', '저지하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '阝', stroke_count: 8, examples: [{ sentence: '進行を阻む。', translation: '진행을 막다.' }] },
  { word: '漠', readings: ['ばく'], meanings: ['막연하다', '사막'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'kanji', radical: '氵', stroke_count: 13, examples: [{ sentence: '漠然とした不安。', translation: '막연한 불안.' }] },
];

const N2_VOCAB = [
  // ── 기존 12개 ──
  { word: '概要', readings: ['がいよう'], meanings: ['개요', '요약'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '計画の概要を説明します。', translation: '계획의 개요를 설명합니다.' }] },
  { word: '傾向', readings: ['けいこう'], meanings: ['경향', '추세'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '最近の傾向を分析します。', translation: '최근의 경향을 분석합니다.' }] },
  { word: '貢献する', readings: ['こうけんする'], meanings: ['공헌하다', '기여하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '社会に貢献したいです。', translation: '사회에 공헌하고 싶습니다.' }] },
  { word: '把握する', readings: ['はあくする'], meanings: ['파악하다', '이해하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '状況を把握します。', translation: '상황을 파악합니다.' }] },
  { word: '促進する', readings: ['そくしんする'], meanings: ['촉진하다', '추진하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '経済発展を促進します。', translation: '경제 발전을 촉진합니다.' }] },
  { word: '維持する', readings: ['いじする'], meanings: ['유지하다', '보전하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '現状を維持します。', translation: '현상을 유지합니다.' }] },
  { word: '排除する', readings: ['はいじょする'], meanings: ['배제하다', '제거하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '障害を排除します。', translation: '장애를 제거합니다.' }] },
  { word: '矛盾', readings: ['むじゅん'], meanings: ['모순'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '彼の発言は矛盾しています。', translation: '그의 발언은 모순됩니다.' }] },
  { word: '抽象的', readings: ['ちゅうしょうてき'], meanings: ['추상적'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '抽象的な概念を理解します。', translation: '추상적인 개념을 이해합니다.' }] },
  { word: '具体的', readings: ['ぐたいてき'], meanings: ['구체적'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '具体的な例を挙げます。', translation: '구체적인 예를 들겠습니다.' }] },
  { word: '現象', readings: ['げんしょう'], meanings: ['현상'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '自然現象を観察します。', translation: '자연 현상을 관찰합니다.' }] },
  { word: '課題', readings: ['かだい'], meanings: ['과제', '문제점'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '今後の課題を検討します。', translation: '향후 과제를 검토합니다.' }] },

  // ── 신규 45개 ──
  { word: '縮小する', readings: ['しゅくしょうする'], meanings: ['축소하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '規模を縮小します。', translation: '규모를 축소합니다.' }] },
  { word: '拡大する', readings: ['かくだいする'], meanings: ['확대하다', '확장하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '事業を拡大します。', translation: '사업을 확대합니다.' }] },
  { word: '雇用', readings: ['こよう'], meanings: ['고용'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '雇用を創出します。', translation: '고용을 창출합니다.' }] },
  { word: '解雇する', readings: ['かいこする'], meanings: ['해고하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '社員を解雇しました。', translation: '직원을 해고했습니다.' }] },
  { word: '抵抗する', readings: ['ていこうする'], meanings: ['저항하다', '반발하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '変化に抵抗します。', translation: '변화에 저항합니다.' }] },
  { word: '克服する', readings: ['こくふくする'], meanings: ['극복하다', '이겨내다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '困難を克服します。', translation: '어려움을 극복합니다.' }] },
  { word: '干渉する', readings: ['かんしょうする'], meanings: ['간섭하다', '개입하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '内政に干渉しません。', translation: '내정에 간섭하지 않습니다.' }] },
  { word: '依存する', readings: ['いぞんする'], meanings: ['의존하다', '기대다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '他者に依存しすぎます。', translation: '타인에게 너무 의존합니다.' }] },
  { word: '曖昧な', readings: ['あいまいな'], meanings: ['애매한', '불명확한'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '曖昧な表現は避けます。', translation: '애매한 표현은 피합니다.' }] },
  { word: '明確な', readings: ['めいかくな'], meanings: ['명확한', '분명한'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '明確な指示をします。', translation: '명확한 지시를 합니다.' }] },
  { word: '徹底的な', readings: ['てっていてきな'], meanings: ['철저한'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '徹底的に調査します。', translation: '철저하게 조사합니다.' }] },
  { word: '慎重な', readings: ['しんちょうな'], meanings: ['신중한', '조심스러운'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '慎重に判断します。', translation: '신중하게 판단합니다.' }] },
  { word: '積極的な', readings: ['せっきょくてきな'], meanings: ['적극적인'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '積極的に参加します。', translation: '적극적으로 참여합니다.' }] },
  { word: '消極的な', readings: ['しょうきょくてきな'], meanings: ['소극적인'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '消極的な態度を取ります。', translation: '소극적인 태도를 취합니다.' }] },
  { word: '効率的な', readings: ['こうりつてきな'], meanings: ['효율적인'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '効率的に仕事をします。', translation: '효율적으로 일합니다.' }] },
  { word: '対策', readings: ['たいさく'], meanings: ['대책', '방안'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '対策を講じます。', translation: '대책을 강구합니다.' }] },
  { word: '方針', readings: ['ほうしん'], meanings: ['방침', '방향'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '方針を決めます。', translation: '방침을 정합니다.' }] },
  { word: '根拠', readings: ['こんきょ'], meanings: ['근거', '증거'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '根拠を示してください。', translation: '근거를 제시해주세요.' }] },
  { word: '前提', readings: ['ぜんてい'], meanings: ['전제', '조건'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '前提を確認します。', translation: '전제를 확인합니다.' }] },
  { word: '検討する', readings: ['けんとうする'], meanings: ['검토하다', '고려하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '提案を検討します。', translation: '제안을 검토합니다.' }] },
  { word: '推進する', readings: ['すいしんする'], meanings: ['추진하다', '진행하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'プロジェクトを推進します。', translation: '프로젝트를 추진합니다.' }] },
  { word: '実施する', readings: ['じっしする'], meanings: ['실시하다', '시행하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '調査を実施します。', translation: '조사를 실시합니다.' }] },
  { word: '評価する', readings: ['ひょうかする'], meanings: ['평가하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '成果を評価します。', translation: '성과를 평가합니다.' }] },
  { word: '分析する', readings: ['ぶんせきする'], meanings: ['분석하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'データを分析します。', translation: '데이터를 분석합니다.' }] },
  { word: '調整する', readings: ['ちょうせいする'], meanings: ['조정하다', '조율하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'スケジュールを調整します。', translation: '스케줄을 조정합니다.' }] },
  { word: '改善する', readings: ['かいぜんする'], meanings: ['개선하다', '향상시키다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '品質を改善します。', translation: '품질을 개선합니다.' }] },
  { word: '普及する', readings: ['ふきゅうする'], meanings: ['보급하다', '확산되다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'スマホが普及しました。', translation: '스마트폰이 보급됐습니다.' }] },
  { word: '収入', readings: ['しゅうにゅう'], meanings: ['수입', '소득'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '収入が増えました。', translation: '수입이 늘었습니다.' }] },
  { word: '支出', readings: ['ししゅつ'], meanings: ['지출', '지급'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '支出を抑えます。', translation: '지출을 억제합니다.' }] },
  { word: '利益', readings: ['りえき'], meanings: ['이익', '이득'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '利益を上げます。', translation: '이익을 올립니다.' }] },
  { word: '損害', readings: ['そんがい'], meanings: ['손해', '피해'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '損害を最小限に抑えます。', translation: '손해를 최소화합니다.' }] },
  { word: '契約する', readings: ['けいやくする'], meanings: ['계약하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '契約を締結します。', translation: '계약을 체결합니다.' }] },
  { word: '交渉する', readings: ['こうしょうする'], meanings: ['협상하다', '교섭하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '条件を交渉します。', translation: '조건을 협상합니다.' }] },
  { word: '妨げる', readings: ['さまたげる'], meanings: ['방해하다', '저해하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '進歩を妨げます。', translation: '진보를 방해합니다.' }] },
  { word: '促す', readings: ['うながす'], meanings: ['촉구하다', '재촉하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '早急な対応を促します。', translation: '신속한 대응을 촉구합니다.' }] },
  { word: '認識する', readings: ['にんしきする'], meanings: ['인식하다', '알다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '問題を認識します。', translation: '문제를 인식합니다.' }] },
  { word: '主張する', readings: ['しゅちょうする'], meanings: ['주장하다', '역설하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '自分の意見を主張します。', translation: '자신의 의견을 주장합니다.' }] },
  { word: '批判する', readings: ['ひはんする'], meanings: ['비판하다', '비평하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '政策を批判します。', translation: '정책을 비판합니다.' }] },
  { word: '承認する', readings: ['しょうにんする'], meanings: ['승인하다', '인정하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '申請を承認します。', translation: '신청을 승인합니다.' }] },
  { word: '拒否する', readings: ['きょひする'], meanings: ['거부하다', '거절하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '要求を拒否します。', translation: '요구를 거부합니다.' }] },
  { word: '協力する', readings: ['きょうりょくする'], meanings: ['협력하다', '협조하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '互いに協力します。', translation: '서로 협력합니다.' }] },
  { word: '対応する', readings: ['たいおうする'], meanings: ['대응하다', '처리하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '問題に対応します。', translation: '문제에 대응합니다.' }] },
  { word: '相互', readings: ['そうご'], meanings: ['상호', '서로'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '相互理解が大切です。', translation: '상호 이해가 중요합니다.' }] },
  { word: '阻む', readings: ['はばむ'], meanings: ['가로막다', '방해하다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '進路を阻みます。', translation: '진로를 가로막습니다.' }] },
  { word: '騒動', readings: ['そうどう'], meanings: ['소동', '소란'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '騒動が起きました。', translation: '소동이 일어났습니다.' }] },
];

const N2_EXPRESSIONS = [
  { word: '今後ともよろしくお願いします', readings: ['こんごともよろしくおねがいします'], meanings: ['앞으로도 잘 부탁드립니다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: '今後ともよろしくお願いします。', translation: '앞으로도 잘 부탁드립니다.' }] },
  { word: 'ご確認ください', readings: ['ごかくにんください'], meanings: ['확인해 주세요'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: '添付ファイルをご確認ください。', translation: '첨부 파일을 확인해 주세요.' }] },
  { word: 'ご連絡いたします', readings: ['ごれんらくいたします'], meanings: ['연락드리겠습니다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: '後ほどご連絡いたします。', translation: '나중에 연락드리겠습니다.' }] },
  { word: 'お手数をおかけします', readings: ['おてすうをおかけします'], meanings: ['수고스럽게 해드립니다', '번거롭게 해드립니다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: 'お手数をおかけしますが、よろしくお願いします。', translation: '번거롭게 해드리지만 잘 부탁드립니다.' }] },
  { word: 'ご不便をおかけします', readings: ['ごふべんをおかけします'], meanings: ['불편을 드립니다'], cert_level: 'N2', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: 'ご不便をおかけして申し訳ありません。', translation: '불편을 드려 죄송합니다.' }] },
];

// ════════════════════════════════════════════════════════
//  N1 데이터
// ════════════════════════════════════════════════════════

const N1_KANJI = [
  // ── 기존 4개 ──
  { word: '錯', readings: ['さく'], meanings: ['뒤섞이다', '착각'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '金', stroke_count: 16, examples: [{ sentence: '錯覚を起こす。', translation: '착각을 일으키다.' }] },
  { word: '欺', readings: ['ぎ', 'あざむ(く)'], meanings: ['속이다', '기만'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '欠', stroke_count: 12, examples: [{ sentence: '人を欺く。', translation: '사람을 속이다.' }] },
  { word: '懸', readings: ['けん', 'か(ける)'], meanings: ['걸다', '현상금'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '心', stroke_count: 20, examples: [{ sentence: '命を懸ける。', translation: '목숨을 걸다.' }] },
  { word: '矯', readings: ['きょう', 'た(める)'], meanings: ['교정', '바로잡다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '矢', stroke_count: 17, examples: [{ sentence: '悪習を矯正する。', translation: '나쁜 습관을 교정하다.' }] },

  // ── 신규 11개 ──
  { word: '憤', readings: ['ふん', 'いきどお(る)'], meanings: ['분개하다', '분노'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '心', stroke_count: 15, examples: [{ sentence: '不正に憤る。', translation: '불정에 분개하다.' }] },
  { word: '諦', readings: ['てい', 'あきら(める)'], meanings: ['단념하다', '포기하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '言', stroke_count: 16, examples: [{ sentence: '夢を諦める。', translation: '꿈을 포기하다.' }] },
  { word: '窮', readings: ['きゅう', 'きわ(まる)'], meanings: ['궁하다', '다하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '穴', stroke_count: 15, examples: [{ sentence: '窮地に立たされる。', translation: '궁지에 몰리다.' }] },
  { word: '陥', readings: ['かん', 'おちい(る)'], meanings: ['빠지다', '함락'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '阝', stroke_count: 10, examples: [{ sentence: '危機に陥る。', translation: '위기에 빠지다.' }] },
  { word: '憧', readings: ['どう', 'あこが(れる)'], meanings: ['동경하다', '그리워하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '心', stroke_count: 15, examples: [{ sentence: '都会に憧れる。', translation: '도시를 동경하다.' }] },
  { word: '煩', readings: ['はん', 'わずら(う)', 'わずら(わしい)'], meanings: ['번거롭다', '성가시다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '火', stroke_count: 13, examples: [{ sentence: '煩わしい手続き。', translation: '번거로운 절차.' }] },
  { word: '滑', readings: ['かつ', 'すべ(る)', 'なめ(らか)'], meanings: ['미끄러지다', '매끄럽다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '氵', stroke_count: 13, examples: [{ sentence: '道が滑る。', translation: '길이 미끄럽다.' }] },
  { word: '疎', readings: ['そ', 'うと(い)', 'うと(む)'], meanings: ['소원하다', '모르다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '疋', stroke_count: 12, examples: [{ sentence: '政治に疎い。', translation: '정치에 어둡다.' }] },
  { word: '凛', readings: ['りん'], meanings: ['늠름하다', '씩씩하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '冫', stroke_count: 15, examples: [{ sentence: '凛とした態度。', translation: '늠름한 태도.' }] },
  { word: '傲', readings: ['ごう'], meanings: ['오만하다', '거만하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '人', stroke_count: 13, examples: [{ sentence: '傲慢な態度をとる。', translation: '오만한 태도를 취하다.' }] },
  { word: '謙', readings: ['けん'], meanings: ['겸손하다', '사양하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'kanji', radical: '言', stroke_count: 17, examples: [{ sentence: '謙虚な姿勢を持つ。', translation: '겸손한 자세를 가지다.' }] },
];

const N1_VOCAB = [
  // ── 기존 8개 ──
  { word: '欺く', readings: ['あざむく'], meanings: ['속이다', '기만하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '相手を欺いてはいけない。', translation: '상대를 속여서는 안 된다.' }] },
  { word: '崩壊する', readings: ['ほうかいする'], meanings: ['붕괴하다', '무너지다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '社会制度が崩壊します。', translation: '사회 제도가 붕괴됩니다.' }] },
  { word: '揺れる', readings: ['ゆれる'], meanings: ['흔들리다', '동요하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '地震で建物が揺れた。', translation: '지진으로 건물이 흔들렸다.' }] },
  { word: '厳粛', readings: ['げんしゅく'], meanings: ['엄숙', '장엄'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '厳粛な雰囲気でした。', translation: '엄숙한 분위기였습니다.' }] },
  { word: '矯正する', readings: ['きょうせいする'], meanings: ['교정하다', '바로잡다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '姿勢を矯正します。', translation: '자세를 교정합니다.' }] },
  { word: '錯覚', readings: ['さっかく'], meanings: ['착각', '착시'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '錯覚を利用したデザインです。', translation: '착시를 이용한 디자인입니다.' }] },
  { word: '潔い', readings: ['いさぎよい'], meanings: ['깔끔하다', '결백하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '潔く謝りました。', translation: '깔끔하게 사과했습니다.' }] },
  { word: '凄まじい', readings: ['すさまじい'], meanings: ['굉장하다', '무시무시하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '凄まじい速さで走る。', translation: '굉장한 속도로 달린다.' }] },

  // ── 신규 30개 ──
  { word: '憤る', readings: ['いきどおる'], meanings: ['분개하다', '울분을 느끼다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '不公平な扱いに憤ります。', translation: '불공평한 대우에 분개합니다.' }] },
  { word: '諦める', readings: ['あきらめる'], meanings: ['포기하다', '단념하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '夢を諦めません。', translation: '꿈을 포기하지 않습니다.' }] },
  { word: '陥る', readings: ['おちいる'], meanings: ['빠지다', '함정에 걸리다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '危機に陥りました。', translation: '위기에 빠졌습니다.' }] },
  { word: '憧れる', readings: ['あこがれる'], meanings: ['동경하다', '그리워하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '宇宙飛行士に憧れます。', translation: '우주비행사를 동경합니다.' }] },
  { word: '煩わしい', readings: ['わずらわしい'], meanings: ['번거롭다', '성가시다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '煩わしい手続きが多いです。', translation: '번거로운 절차가 많습니다.' }] },
  { word: '傲慢な', readings: ['ごうまんな'], meanings: ['오만한', '거만한'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '傲慢な態度を改めます。', translation: '오만한 태도를 고칩니다.' }] },
  { word: '謙虚な', readings: ['けんきょな'], meanings: ['겸손한', '겸허한'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '謙虚に学びます。', translation: '겸손하게 배웁니다.' }] },
  { word: '稀な', readings: ['まれな'], meanings: ['드문', '희귀한'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '稀な才能を持っています。', translation: '드문 재능을 가지고 있습니다.' }] },
  { word: '儚い', readings: ['はかない'], meanings: ['덧없다', '무상하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '人生は儚いものです。', translation: '인생은 덧없는 것입니다.' }] },
  { word: '脆い', readings: ['もろい'], meanings: ['취약하다', '깨지기 쉽다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '脆い構造を補強します。', translation: '취약한 구조를 보강합니다.' }] },
  { word: '辛抱する', readings: ['しんぼうする'], meanings: ['인내하다', '참다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '困難を辛抱します。', translation: '어려움을 인내합니다.' }] },
  { word: '抹消する', readings: ['まっしょうする'], meanings: ['말소하다', '지우다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: 'データを抹消します。', translation: '데이터를 말소합니다.' }] },
  { word: '覆す', readings: ['くつがえす'], meanings: ['뒤엎다', '뒤집다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '定説を覆します。', translation: '정설을 뒤엎습니다.' }] },
  { word: '凌ぐ', readings: ['しのぐ'], meanings: ['견뎌내다', '극복하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '苦境を凌ぎます。', translation: '역경을 견뎌냅니다.' }] },
  { word: '躊躇する', readings: ['ちゅうちょする'], meanings: ['망설이다', '주저하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '決断を躊躇します。', translation: '결단을 망설입니다.' }] },
  { word: '模索する', readings: ['もさくする'], meanings: ['모색하다', '찾아내다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '解決策を模索します。', translation: '해결책을 모색합니다.' }] },
  { word: '揺るぎない', readings: ['ゆるぎない'], meanings: ['흔들림 없는', '확고한'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '揺るぎない信念を持ちます。', translation: '흔들림 없는 신념을 가집니다.' }] },
  { word: '根気', readings: ['こんき'], meanings: ['끈기', '인내'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '根気強く続けます。', translation: '끈기 있게 계속합니다.' }] },
  { word: '執着', readings: ['しゅうちゃく'], meanings: ['집착', '고집'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '過去への執着を捨てます。', translation: '과거에 대한 집착을 버립니다.' }] },
  { word: '葛藤', readings: ['かっとう'], meanings: ['갈등', '내적 갈등'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '内なる葛藤を抱えます。', translation: '내면의 갈등을 안고 있습니다.' }] },
  { word: '苦悩', readings: ['くのう'], meanings: ['고뇌', '괴로움'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '苦悩を乗り越えます。', translation: '고뇌를 극복합니다.' }] },
  { word: '余儀ない', readings: ['よぎない'], meanings: ['어쩔 수 없는', '불가피한'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '余儀なく退場しました。', translation: '어쩔 수 없이 퇴장했습니다.' }] },
  { word: '見極める', readings: ['みきわめる'], meanings: ['판별하다', '정확히 보다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '真偽を見極めます。', translation: '진위를 판별합니다.' }] },
  { word: '成し遂げる', readings: ['なしとげる'], meanings: ['이루어내다', '완수하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '目標を成し遂げます。', translation: '목표를 이루어냅니다.' }] },
  { word: '乗り越える', readings: ['のりこえる'], meanings: ['극복하다', '뛰어넘다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '困難を乗り越えます。', translation: '어려움을 극복합니다.' }] },
  { word: '打ち明ける', readings: ['うちあける'], meanings: ['털어놓다', '솔직히 말하다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '悩みを打ち明けます。', translation: '고민을 털어놓습니다.' }] },
  { word: '追い詰める', readings: ['おいつめる'], meanings: ['궁지에 몰다', '막다른 곳으로 몰다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '相手を追い詰めます。', translation: '상대를 궁지에 몹니다.' }] },
  { word: '滑らか', readings: ['なめらか'], meanings: ['매끄럽다', '부드럽다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '滑らかな肌を保ちます。', translation: '매끄러운 피부를 유지합니다.' }] },
  { word: '鮮明な', readings: ['せんめいな'], meanings: ['선명한', '뚜렷한'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '鮮明な記憶が残ります。', translation: '선명한 기억이 남습니다.' }] },
  { word: '疎い', readings: ['うとい'], meanings: ['어둡다', '소원하다', '모르다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'vocab', examples: [{ sentence: '最新技術に疎いです。', translation: '최신 기술에 어둡습니다.' }] },
];

const N1_EXPRESSIONS = [
  { word: '余儀なくされる', readings: ['よぎなくされる'], meanings: ['어쩔 수 없이 ~하게 되다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: '中断を余儀なくされました。', translation: '중단을 어쩔 수 없이 하게 됐습니다.' }] },
  { word: 'に他ならない', readings: ['にほかならない'], meanings: ['다름 아닌', '바로 ~이다'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: 'これは失敗に他なりません。', translation: '이것은 다름 아닌 실패입니다.' }] },
  { word: 'とは言え', readings: ['とはいえ'], meanings: ['그렇다고는 해도', '그래도'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: '難しい。とは言え、諦めません。', translation: '어렵다. 그렇다고는 해도 포기하지 않겠습니다.' }] },
  { word: 'を踏まえて', readings: ['をふまえて'], meanings: ['~을 바탕으로', '~을 근거로'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: '現状を踏まえて計画します。', translation: '현황을 바탕으로 계획합니다.' }] },
  { word: 'を問わず', readings: ['をとわず'], meanings: ['~에 관계없이', '~을 불문하고'], cert_level: 'N1', cert_type: 'JLPT', word_type: 'expression', examples: [{ sentence: '年齢を問わず応募できます。', translation: '나이에 관계없이 지원할 수 있습니다.' }] },
];

const ALL_N2N1 = [
  ...N2_KANJI,
  ...N2_VOCAB,
  ...N2_EXPRESSIONS,
  ...N1_KANJI,
  ...N1_VOCAB,
  ...N1_EXPRESSIONS,
];

async function seedN2N1() {
  console.log('N2/N1 카드 시딩 시작...');

  const { data: existing } = await supabase
    .from('cards')
    .select('word')
    .in('cert_level', ['N2', 'N1'])
    .eq('cert_type', 'JLPT');

  const existingSet = new Set((existing ?? []).map((c: any) => c.word));
  const newCards = ALL_N2N1.filter((c) => !existingSet.has(c.word));

  if (newCards.length === 0) {
    console.log('이미 모든 N2/N1 카드가 존재합니다.');
    return;
  }

  console.log(`기존: ${existingSet.size}개, 신규: ${newCards.length}개`);

  const { data, error } = await supabase.from('cards').insert(newCards).select('id');
  if (error) {
    console.error('오류:', error.message);
    process.exit(1);
  }
  console.log(`✅ N2/N1 카드 ${data?.length}개 삽입 완료`);
  const n2 = ALL_N2N1.filter(c => c.cert_level === 'N2');
  const n1 = ALL_N2N1.filter(c => c.cert_level === 'N1');
  console.log(`   - N2: 한자 ${n2.filter(c => c.word_type === 'kanji').length}개, 어휘 ${n2.filter(c => c.word_type === 'vocab').length}개, 표현 ${n2.filter(c => c.word_type === 'expression').length}개`);
  console.log(`   - N1: 한자 ${n1.filter(c => c.word_type === 'kanji').length}개, 어휘 ${n1.filter(c => c.word_type === 'vocab').length}개, 표현 ${n1.filter(c => c.word_type === 'expression').length}개`);
}

seedN2N1().then(() => process.exit(0));
