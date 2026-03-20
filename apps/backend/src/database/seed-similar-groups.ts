/**
 * 전 급수 유사 한자 그룹 시드
 *
 * 현황: N5에 5개만 존재, N4~N1은 0개
 * 목표: 학습자가 자주 혼동하는 한자 쌍/그룹 60+ 개 추가
 *
 * 실행: npx ts-node src/database/seed-similar-groups.ts
 */

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

// ─── 유사 한자 그룹 정의 ─────────────────────────────────────────
// card_words: DB의 cards.word 값과 정확히 일치해야 함
// 2개 이상 매칭되어야 실제 삽입됨

const SIMILAR_GROUPS = [

  // ════════════════════════════════════════════════════
  // N5 추가 그룹 (기존 5개 외)
  // ════════════════════════════════════════════════════

  {
    label: '木 vs 本 vs 末',
    description: '木(き・나무)는 기본형, 本(もと・근본/책)은 아래에 가로획 추가, 末(すえ・끝)은 위에 가로획 추가',
    card_words: ['木', '本', '末'],
  },
  {
    label: '入 vs 人',
    description: '入(はいる・들어가다)는 왼쪽 획이 더 길고 안쪽으로 모임, 人(ひと・사람)은 두 획이 대칭',
    card_words: ['入', '人'],
  },
  {
    label: '右 vs 左',
    description: '右(みぎ・오른쪽)는 가로획이 먼저, 左(ひだり・왼쪽)는 세로획이 먼저 — 필순이 반대',
    card_words: ['右', '左'],
  },
  {
    label: '白 vs 百',
    description: '白(しろ・하얗다)는 획이 4개, 百(ひゃく・백)은 위에 가로획 하나 더 (5획)',
    card_words: ['白', '百'],
  },
  {
    label: '目 vs 日',
    description: '目(め・눈)는 세로가 길고 안에 가로획 2개, 日(ひ・해/날)은 안에 가로획 1개',
    card_words: ['目', '日'],
  },
  {
    label: '天 vs 夫',
    description: '天(てん・하늘)는 위의 가로획이 더 짧음, 夫(おっと・남편)는 위의 가로획이 더 김',
    card_words: ['天', '夫'],
  },
  {
    label: '手 vs 毛',
    description: '手(て・손)는 가로획이 3개에 마지막 획이 갈고리, 毛(け・털)는 마지막 획이 구부러짐',
    card_words: ['手', '毛'],
  },
  {
    label: '力 vs 刀',
    description: '力(ちから・힘)는 왼쪽 획이 꺾여 내려오고 오른쪽에 짧은 획, 刀(かたな・칼)는 오른쪽 획이 길게 내려옴',
    card_words: ['力', '刀'],
  },
  {
    label: '見 vs 貝',
    description: '見(みる・보다)는 아래에 人, 貝(かい・조개)는 아래에 目처럼 가로획이 있는 형태',
    card_words: ['見', '貝'],
  },
  {
    label: '花 vs 化',
    description: '花(はな・꽃)는 艹(초두)가 위에 있음, 化(ばける・변하다)는 초두 없이 사람이 변하는 모습',
    card_words: ['花', '化'],
  },
  {
    label: '夕 vs 外',
    description: '夕(ゆう・저녁)는 단독 글자, 外(そと・바깥)는 夕에 卜(점)을 더한 형태',
    card_words: ['夕', '外'],
  },
  {
    label: '子 vs 了',
    description: '子(こ・아이)는 가로획이 있음, 了(おわる・마치다)는 가로획 없이 획이 2개뿐',
    card_words: ['子', '了'],
  },

  // ════════════════════════════════════════════════════
  // N4 그룹
  // ════════════════════════════════════════════════════

  {
    label: '止 vs 正',
    description: '止(とまる・멈추다)는 3획, 正(ただしい・바르다)는 위에 가로획 하나 더 (5획)',
    card_words: ['止', '正'],
  },
  {
    label: '働 vs 動',
    description: '働(はたらく・일하다)는 亻(인변) 있음, 動(うごく・움직이다)는 인변 없음',
    card_words: ['働', '動'],
  },
  {
    label: '転 vs 伝',
    description: '転(ころがる・구르다)は 車(수레)가 있음, 伝(つたわる・전달되다)는 亻(인변) 있음',
    card_words: ['転', '伝'],
  },
  {
    label: '週 vs 運',
    description: '週(しゅう・주간)는 周(주위), 運(はこぶ・운반하다)는 軍(군대) — 모두 辶(책받침)이 있음',
    card_words: ['週', '運'],
  },
  {
    label: '旅 vs 族',
    description: '旅(たびする・여행하다)는 방(방패)이 없고 획수가 적음, 族(ぞく・족)는 방(화살) 모양이 포함',
    card_words: ['旅', '族'],
  },
  {
    label: '服 vs 復',
    description: '服(ふく・옷/복종)는 오른쪽이 간단, 復(もどる・돌아오다)는 彳(두인변)+夊(뒤처질 쇠)',
    card_words: ['服', '復'],
  },
  {
    label: '形 vs 型',
    description: '形(かたち・모양)는 彡(삼수)가 오른쪽, 型(かた・틀/유형)는 아래에 土(흙)',
    card_words: ['形', '型'],
  },
  {
    label: '始 vs 姉',
    description: '始(はじまる・시작하다)는 女+台, 姉(あね・언니)는 女+市 — 오른쪽 부분이 다름',
    card_words: ['始', '姉'],
  },
  {
    label: '急 vs 感',
    description: '急(いそぐ・서두르다)는 위에 爪+心, 感(かんじる・느끼다)는 咸+心 — 모두 心이 아래에',
    card_words: ['急', '感'],
  },
  {
    label: '医 vs 意',
    description: '医(いしゃ・의사)는 匚 안에 矢, 意(こころ・뜻/의미)는 音+心',
    card_words: ['医', '意'],
  },
  {
    label: '洗 vs 先',
    description: '洗(あらう・씻다)는 氵(삼수변) 있음, 先(さき・먼저)는 삼수변 없음',
    card_words: ['洗', '先'],
  },
  {
    label: '借 vs 貸',
    description: '借(かりる・빌리다)는 亻(인변)+昔, 貸(かす・빌려주다)는 代+貝 — 빌리는 방향이 반대',
    card_words: ['借', '貸'],
  },
  {
    label: '教 vs 数',
    description: '教(おしえる・가르치다)는 오른쪽에 攴(등글월문), 数(かずかぞえる・수/세다)는 오른쪽에 攵(변형)',
    card_words: ['教', '数'],
  },
  {
    label: '乗 vs 来',
    description: '乗(のる・타다)는 획이 많고 아래에 ホ, 来(くる・오다)는 획이 간단',
    card_words: ['乗', '来'],
  },
  {
    label: '図 vs 国',
    description: '図(ず・그림/도표)는 囗 안에 ×, 国(くに・나라)는 囗 안에 玉',
    card_words: ['図', '国'],
  },
  {
    label: '飲 vs 飯',
    description: '飲(のむ・마시다)는 食+欠(하품), 飯(ごはん・밥)는 食+反(돌이킬 반)',
    card_words: ['飲', '飯'],
  },

  // ════════════════════════════════════════════════════
  // N3 그룹
  // ════════════════════════════════════════════════════

  {
    label: '暖 vs 温 vs 熱',
    description: '暖(あたたかい・따뜻하다)は 日+爰, 温(ぬるい・미지근하다)는 氵+皿, 熱(あつい・뜨겁다)는 灬(불) — 온도 순서: 暖<温<熱',
    card_words: ['暖', '温', '熱'],
  },
  {
    label: '案 vs 安',
    description: '案(あん・안건/계획)는 木+安, 安(やすい・안전하다/저렴하다)는 宀+女 — 案은 安을 포함',
    card_words: ['案', '安'],
  },
  {
    label: '静 vs 情 vs 清',
    description: '静(しずか・조용하다)는 青+爭, 情(なさけ・정/감정)는 忄+青, 清(きよい・맑다)는 氵+青 — 변(偏)이 다름',
    card_words: ['静', '情', '清'],
  },
  {
    label: '受 vs 授',
    description: '受(うける・받다)는 亻 없음, 授(さずける・수여하다)는 亻(인변) 있음 — 인변 유무로 구별',
    card_words: ['受', '授'],
  },
  {
    label: '苦 vs 若',
    description: '苦(くるしい・괴롭다)는 艹+古, 若(わかい・젊다)는 艹+右 — 아래 부분이 다름',
    card_words: ['苦', '若'],
  },
  {
    label: '折 vs 析',
    description: '折(おる・접다/꺾다)는 扌(손)+斤, 析(わかつ・분석하다)는 木+斤 — 왼쪽 변이 다름',
    card_words: ['折', '析'],
  },
  {
    label: '連 vs 運',
    description: '連(つながる・연결되다)는 辶+車, 運(はこぶ・운반하다)는 辶+軍 — 책받침은 같고 내부가 다름',
    card_words: ['連', '運'],
  },
  {
    label: '構 vs 橋',
    description: '構(かまえる・구조/자세)는 木+冓, 橋(はし・다리)는 木+喬 — 나무 변은 같고 나머지가 다름',
    card_words: ['構', '橋'],
  },
  {
    label: '指 vs 脂',
    description: '指(ゆび・손가락)는 扌(손변), 脂(あぶら・지방/기름)는 月(육달월) — 변이 다름',
    card_words: ['指', '脂'],
  },
  {
    label: '仮 vs 仲',
    description: '仮(かり・임시)는 亻+反, 仲(なか・사이/중간)는 亻+中 — 인변은 같고 오른쪽이 다름',
    card_words: ['仮', '仲'],
  },
  {
    label: '望 vs 朝',
    description: '望(のぞむ・바라다)는 亡+月+壬, 朝(あさ・아침)는 両+月 — 月을 공유하지만 전혀 다른 의미',
    card_words: ['望', '朝'],
  },
  {
    label: '末 vs 未',
    description: '末(すえ・끝)は 위 가로획이 더 길고, 未(まだ・아직)는 아래 가로획이 더 긺 — 한 획의 길이 차이',
    card_words: ['末', '未'],
  },
  {
    label: '己 vs 已 vs 巳',
    description: '己(おのれ・자기)는 입구가 반 정도 열림, 已(すでに・이미)는 조금 더 열림, 巳(み・뱀띠)는 완전히 닫힘',
    card_words: ['己', '已', '巳'],
  },
  {
    label: '招 vs 紹',
    description: '招(まねく・부르다)는 扌(손변), 紹(しょうかいする・소개하다)는 糸(실사변) — 변이 다름',
    card_words: ['招', '紹'],
  },
  {
    label: '格 vs 各',
    description: '格(かく・격식/규격)는 木+各, 各(かく・각각)는 夂+口 — 格은 各을 포함',
    card_words: ['格', '各'],
  },
  {
    label: '防 vs 妨',
    description: '防(ふせぐ・방어하다)는 阝(언덕 부), 妨(さまたげる・방해하다)는 女(여자 변) — 변이 다름',
    card_words: ['防', '妨'],
  },
  {
    label: '課 vs 菓',
    description: '課(か・과목/과제)는 言+果, 菓(か・과자)는 艹+果 — 果를 공유, 위의 변이 다름',
    card_words: ['課', '菓'],
  },

  // ════════════════════════════════════════════════════
  // N2 그룹
  // ════════════════════════════════════════════════════

  {
    label: '侵 vs 浸 vs 寝',
    description: '侵(おかす・침범하다)는 亻(인변), 浸(ひたす・담그다)는 氵(삼수변), 寝(ねる・자다)는 宀(집) — 변으로 구별',
    card_words: ['侵', '浸', '寝'],
  },
  {
    label: '繁 vs 煩',
    description: '繁(しげる・번성하다)는 糸(실사), 煩(わずらう・고민하다)는 火(불)+頁(머리) — 완전히 다른 구조',
    card_words: ['繁', '煩'],
  },
  {
    label: '超 vs 越',
    description: '超(こえる・초월하다)는 走+召, 越(こえる・넘다)는 走+戉 — 走(달릴 주)는 공유, 오른쪽이 다름',
    card_words: ['超', '越'],
  },
  {
    label: '批 vs 比',
    description: '批(ひはんする・비판하다)는 扌(손변)+比, 比(くらべる・비교하다)는 두 사람이 나란한 모양',
    card_words: ['批', '比'],
  },
  {
    label: '描 vs 猫',
    description: '描(えがく・그리다)는 扌(손변)+苗, 猫(ねこ・고양이)는 犭(개사슴록)+苗 — 苗를 공유, 변이 다름',
    card_words: ['描', '猫'],
  },
  {
    label: '担 vs 但',
    description: '担(になう・짊어지다)는 扌+旦, 但(ただし・단/다만)는 亻+旦 — 旦을 공유, 변이 다름',
    card_words: ['担', '但'],
  },
  {
    label: '刺 vs 制 vs 剤',
    description: '刺(さす・찌르다)는 束+刀, 制(せいする・제어하다)는 木+刀, 剤(ざい・약제)는 斉+刀 — 모두 刀변',
    card_words: ['刺', '制', '剤'],
  },
  {
    label: '拡 vs 鉱',
    description: '拡(ひろげる・확대하다)는 扌+廣, 鉱(こう・광석)는 金+廣 — 廣을 공유, 변이 다름',
    card_words: ['拡', '鉱'],
  },
  {
    label: '隣 vs 鱗',
    description: '隣(となり・이웃)는 阝+粦, 鱗(うろこ・비늘)는 魚+粦 — 粦을 공유, 변이 다름',
    card_words: ['隣', '鱗'],
  },
  {
    label: '幹 vs 乾',
    description: '幹(みき・줄기/근간)는 뒤집힌 형태, 乾(かわく・마르다/하늘)는 乙변 있음',
    card_words: ['幹', '乾'],
  },

  // ════════════════════════════════════════════════════
  // N1 그룹
  // ════════════════════════════════════════════════════

  {
    label: '殊 vs 珠',
    description: '殊(ことなる・특별하다)는 歹(뼈 알)+朱, 珠(たま・구슬)는 王(임금)+朱 — 朱를 공유, 변이 다름',
    card_words: ['殊', '珠'],
  },
  {
    label: '慎 vs 鎮',
    description: '慎(つつしむ・삼가다)는 忄(마음)+眞, 鎮(しずめる・진압하다)는 金+眞 — 眞을 공유',
    card_words: ['慎', '鎮'],
  },
  {
    label: '憩 vs 憧',
    description: '憩(いこう・쉬다)는 舌+心, 憧(あこがれる・동경하다)는 童+心 — 心이 아래에 있는 구조',
    card_words: ['憩', '憧'],
  },
  {
    label: '拙 vs 掘',
    description: '拙(へた・서툴다)는 扌+出, 掘(ほる・파다)는 扌+屈 — 손변은 같고 나머지가 다름',
    card_words: ['拙', '掘'],
  },
  {
    label: '薦 vs 薄',
    description: '薦(すすめる・추천하다)는 艹+廌, 薄(うすい・얇다)는 艹+溥 — 초두는 같고 나머지가 다름',
    card_words: ['薦', '薄'],
  },
  {
    label: '誘 vs 謡',
    description: '誘(さそう・유혹하다)는 言+秀, 謡(うたう・읊다)는 言+䍃 — 言변은 같고 나머지가 다름',
    card_words: ['誘', '謡'],
  },
  {
    label: '輝 vs 耀',
    description: '輝(かがやく・빛나다)는 光+車, 耀(かがやく・빛나다)는 羽+隹 — 같은 의미이지만 다른 한자',
    card_words: ['輝', '耀'],
  },
  {
    label: '奔 vs 噴',
    description: '奔(はしる・달리다)는 大+卉, 噴(ふく・뿜다)는 口+賁 — 전혀 다른 구조이지만 헷갈리기 쉬움',
    card_words: ['奔', '噴'],
  },
];

// ─── 메인 ────────────────────────────────────────────────────────
async function seed() {
  console.log('🌱 유사 한자 그룹 시드 시작...\n');

  // 1. 모든 카드 조회 (word → id 맵) — 페이지네이션으로 전체 로드
  const allCards: Array<{ id: string; word: string }> = [];
  let from = 0;
  const PAGE = 1000;
  while (true) {
    const { data, error: cardErr } = await supabase
      .from('cards')
      .select('id, word')
      .range(from, from + PAGE - 1);
    if (cardErr) { console.error('카드 조회 실패:', cardErr.message); process.exit(1); }
    if (!data?.length) break;
    allCards.push(...data);
    if (data.length < PAGE) break;
    from += PAGE;
  }
  const cardMap = new Map(allCards.map((c) => [c.word, c.id]));
  console.log(`  카드 총 ${allCards.length}개 로드\n`);

  // 2. 기존 그룹 label 조회 (중복 방지)
  const { data: existingGroups } = await supabase
    .from('similar_kanji_groups')
    .select('label');
  const existingLabels = new Set((existingGroups ?? []).map((g: any) => g.label));
  console.log(`  기존 그룹: ${existingLabels.size}개\n`);

  // 3. 삽입할 그룹 빌드
  let inserted = 0;
  let skipped = 0;
  let notFound = 0;

  for (const group of SIMILAR_GROUPS) {
    // 중복 라벨 건너뜀
    if (existingLabels.has(group.label)) {
      skipped++;
      continue;
    }

    const card_ids = group.card_words
      .map((w) => cardMap.get(w))
      .filter(Boolean) as string[];

    if (card_ids.length < 2) {
      console.warn(`  ⚠️  [${group.label}] 매칭된 카드 ${card_ids.length}개 — 건너뜀 (필요: 2개 이상)`);
      console.warn(`      미발견 단어: ${group.card_words.filter(w => !cardMap.has(w)).join(', ')}`);
      notFound++;
      continue;
    }

    const { error } = await supabase
      .from('similar_kanji_groups')
      .insert({ label: group.label, description: group.description, card_ids });

    if (error) {
      console.warn(`  ⚠️  [${group.label}] 삽입 실패: ${error.message}`);
    } else {
      const foundWords = group.card_words.filter(w => cardMap.has(w));
      console.log(`  ✅ [${group.label}] 삽입 (${foundWords.join(' / ')})`);
      inserted++;
    }
  }

  console.log('\n─────────────────────────────────');
  console.log(`✅ 삽입 완료: ${inserted}개`);
  console.log(`⏭️  중복 건너뜀: ${skipped}개`);
  console.log(`❌ 카드 미발견: ${notFound}개`);
  process.exit(0);
}

seed().catch((err) => {
  console.error('시드 오류:', err);
  process.exit(1);
});
