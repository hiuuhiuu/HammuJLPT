/**
 * 의미 데이터 대규모 정리 스크립트
 *
 * 전략:
 *   1. 명백히 잘못된 "노이즈 토큰" 제거 (모든 카드에서)
 *   2. 완전히 틀린 의미 전체 교체 (수동 확인된 목록)
 *   3. 의미가 1개도 없어진 카드 감지
 */

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

// ─── 노이즈 토큰: 맥락과 무관하게 삽입된 명백한 오류 단어들 ───────
// 해당 단어가 포함된 카드에서만 삭제 (단어 자체가 주제인 경우 제외)
const NOISE_TOKENS = [
  '빨간색', '빨갛다',          // 색상 관련 아닌 단어에 삽입됨
  '고양이',                    // 猫 관련 아닌 단어에 삽입됨
  '사자',                      // 獅子 관련 아닌 단어에 삽입됨
  '에어컨',                    // 냉방 관련 아닌 단어에 삽입됨
  '수술',                      // 手術 관련 아닌 단어에 삽입됨
  '오른쪽',                    // 右 관련 아닌 단어에 삽입됨
  '왼쪽',                      // 左 관련 아닌 단어에 삽입됨
  '공기)',                      // 표기 오류
  '烏',                        // 한자가 의미 배열에 삽입됨
  '草',                        // 한자가 의미 배열에 삽입됨
  '辞典',                      // 한자가 의미 배열에 삽입됨
];

// 노이즈이지만 해당 단어가 주제인 경우 제외할 단어들 (word에 포함되면 삭제 안 함)
const NOISE_WITH_EXCEPTIONS: { token: string; allowedWords: string[] }[] = [
  { token: '모자', allowedWords: ['帽子', '모자'] },
  { token: '남자', allowedWords: ['男', '男性', '男子', '彼氏', '男の子', '男の人', '男性'] },
  { token: '남성', allowedWords: ['男', '男性', '男子'] },
  { token: '여자', allowedWords: ['女', '女性', '女子', '彼女', '女の子', '女の人'] },
  { token: '여성', allowedWords: ['女', '女性', '女子'] },
  { token: '아들', allowedWords: ['息子', '子供', '男の子'] },
  { token: '딸', allowedWords: ['娘', '長女'] },
  { token: '펜', allowedWords: ['ペン', '万年筆', 'ボールペン'] },
  { token: '기차', allowedWords: ['汽車', '電車', '列車', '特急', '急行'] },
  { token: '자동차', allowedWords: ['自動車', '車'] },
  { token: '버스', allowedWords: ['バス'] },
  { token: '미술', allowedWords: ['美術', '芸術'] },
  { token: '귀', allowedWords: ['耳'] },
  { token: '공기', allowedWords: ['空気', '大気'] },
  { token: '시간', allowedWords: ['時間', '時'] },
  { token: '때', allowedWords: ['時', '時間', '頃', '際'] },
  { token: '은행', allowedWords: ['銀行'] },
  { token: '학교', allowedWords: ['学校', '小学校', '中学校', '高校', '大学'] },
  { token: '이해하다', allowedWords: ['理解', '分かる', '解釈'] },
  { token: '전화하다', allowedWords: ['電話', '呼ぶ'] },
  { token: '부르다', allowedWords: ['呼ぶ', '歌う'] },
  { token: '마른', allowedWords: ['乾く', '痩せる', '乾燥'] },
  { token: '달리다', allowedWords: ['走る', '駆ける'] },
  { token: '뛰다', allowedWords: ['走る', '跳ぶ', '飛ぶ'] },
  { token: '가다', allowedWords: ['行く', '通う', '向かう'] },
  { token: '오다', allowedWords: ['来る', '到着'] },
  { token: '보다', allowedWords: ['見る', '観る', '眺める', '診る'] },
  { token: '키가 크다', allowedWords: ['背が高い', '高い', '伸びる'] },
  { token: '홍보', allowedWords: ['宣伝', '広報', 'PR'] },
  { token: '요금', allowedWords: ['料金', '運賃', '費用'] },
  { token: '육아', allowedWords: ['育児', '育てる', '子育て'] },
  { token: '다리', allowedWords: ['橋', '脚', '足'] },
  { token: '국가', allowedWords: ['国歌', '国家'] },
];

// ─── 완전히 틀린 의미: 전체 교체 목록 ──────────────────────────────
// { word, correct: string[] }
const FULL_REPLACEMENTS: Array<{ word: string; reading?: string; meanings: string[] }> = [
  // N4
  { word: '皆',    meanings: ['모두', '전부', '다'] },
  { word: '背中',  meanings: ['등', '등판'] },
  { word: '祖父',  meanings: ['할아버지'] },
  { word: '米',    reading: 'こめ', meanings: ['쌀', '쌀알'] },
  { word: '鏡',    meanings: ['거울'] },
  { word: '雲',    meanings: ['구름'] },
  { word: '調べる', meanings: ['조사하다', '검토하다', '찾아보다'] },
  { word: '沸く',  meanings: ['끓다', '끓어오르다', '들끓다'] },
  { word: '湯',    meanings: ['뜨거운 물', '온천물', '목욕물'] },
  { word: '焼く',  meanings: ['굽다', '태우다', '굽히다'] },
  { word: '今度',  meanings: ['이번', '다음번', '이번 기회에'] },
  { word: '訪ねる', meanings: ['방문하다', '찾아가다', '들르다'] },

  // N1 - 명백히 완전 틀린 것들
  { word: '予感',    meanings: ['예감', '불길한 예감', '직감'] },
  { word: '一切',    meanings: ['전혀', '일체', '모든'] },
  { word: '一変',    meanings: ['완전히 변함', '일변하다', '돌변하다'] },
  { word: '一定',    meanings: ['일정하다', '정해진', '고정된'] },
  { word: '久しい',  meanings: ['오래되다', '오랫동안 이어진'] },
  { word: '乏しい',  meanings: ['부족하다', '빈곤하다', '모자라다'] },
  { word: '乗り込む', meanings: ['타고 들어가다', '탑승하다', '올라타다'] },
  { word: '乱れる',  meanings: ['흐트러지다', '어지러워지다', '혼란스러워지다'] },
  { word: '乱用',    meanings: ['남용', '오용'] },
  { word: '了承',    meanings: ['승낙', '이해', '납득'] },
  { word: '予め',    meanings: ['미리', '사전에', '먼저'] },
  { word: '予想',    meanings: ['예상', '기대', '예측'] },
  { word: '予言',    meanings: ['예언', '예고'] },
  { word: '事前',    meanings: ['사전에', '미리', '사전'] },
  { word: '事柄',    meanings: ['사항', '문제', '일'] },
  { word: '事項',    meanings: ['사항', '항목', '조항'] },
  { word: '不図',    meanings: ['갑자기', '문득', '불현듯'] },
  { word: '不在',    meanings: ['부재', '부재중', '자리를 비움'] },
  { word: '不当',    meanings: ['부당하다', '부당한', '부적절한'] },
  { word: '不意',    meanings: ['갑자기', '불시에', '예기치 않게'] },
  { word: '不調',    meanings: ['부조', '컨디션 난조', '상태가 나쁨'] },
  { word: '不順',    meanings: ['불순하다', '불규칙하다', '고르지 않다'] },
  { word: '主任',    meanings: ['주임', '주임자', '담당자'] },
  { word: '中指',    meanings: ['가운데 손가락', '중지'] },
  { word: '人情',    meanings: ['인정', '인간미', '동정심'] },
  { word: '人材',    meanings: ['인재', '인적 자원', '유능한 인재'] },
  { word: '人柄',    meanings: ['인품', '성격', '인격'] },
  { word: '人格',    meanings: ['인격', '인성', '성품'] },
  { word: '人民',    meanings: ['인민', '국민', '민중'] },
  { word: '人目',    meanings: ['남의 시선', '세상의 눈', '주목'] },
  { word: '今更',    meanings: ['이제 와서', '새삼스럽게', '지금 시점에서'] },
  { word: '介護',    meanings: ['간호', '간병', '돌봄'] },
  { word: '仕立てる', meanings: ['재단하다', '만들다', '맞추다'] },
  { word: '伝説',    meanings: ['전설'] },
  { word: '伝達',    meanings: ['전달', '전달하다', '전하다'] },
  { word: '伴う',    meanings: ['동반하다', '수반하다', '따르다'] },
  { word: '位置',    meanings: ['위치', '장소', '자리'] },
  { word: '体格',    meanings: ['체격', '신체 구조', '몸매'] },
  { word: '体裁',    meanings: ['외관', '형식', '체재'] },
  { word: '体験',    meanings: ['체험', '실제 경험'] },
  { word: '何だか',   meanings: ['왠지', '어쩐지', '왠지 모르게'] },
  { word: '何て',    meanings: ['~라니', '~라고', '어째서'] },
  { word: '何と',    meanings: ['어떻게', '뭐라고', '글쎄요'] },
  { word: '何となく', meanings: ['왠지', '왠지 모르게', '어쩐지'] },
  { word: '余り',    meanings: ['나머지', '너무', '~이상'] },
  { word: '余地',    meanings: ['여지', '여유', '공간'] },
  { word: '作',     reading: 'さく', meanings: ['작품', '조각', '제작'] },
  { word: '作る',    meanings: ['만들다', '생산하다', '제작하다'] },
  { word: '作戦',    meanings: ['작전', '전술', '전략'] },
  { word: '作用',    meanings: ['작용', '효과', '영향'] },
  { word: '使い道',  meanings: ['용도', '쓰임새', '사용 방법'] },
  { word: '例え',    meanings: ['비유', '예를 들어', '직유'] },
  { word: '依存',    meanings: ['의존', '의지', '기댐'] },
  { word: '侮辱',    meanings: ['모욕', '굴욕', '멸시'] },
  { word: '侵す',    meanings: ['침략하다', '침범하다', '침해하다'] },
  { word: '便宜',    meanings: ['편의', '편의성', '이점'] },
  { word: '促進',    meanings: ['촉진', '촉구', '장려'] },
  { word: '保管',    meanings: ['보관', '보존', '관리'] },
  { word: '保護',    reading: 'ほご', meanings: ['보호', '보호하다', '지키다'] },
  { word: '俺',     meanings: ['나', '저(남성 캐주얼)'] },
  { word: '倒産',    meanings: ['도산', '파산', '부도'] },
  { word: '値引き',  meanings: ['할인', '값 깎기'] },
  { word: '偏る',    meanings: ['기울다', '치우치다', '편향되다'] },
  { word: '停滞',    meanings: ['침체', '정체', '지연'] },
  { word: '健全',    meanings: ['건전하다', '건강하다', '건실하다'] },
  { word: '側',     meanings: ['편', '측', '옆'] },
  { word: '側面',    meanings: ['측면', '옆면', '면'] },
  { word: '偽物',    meanings: ['가짜', '위조품', '모조품'] },
  { word: '偽造',    meanings: ['위조', '위조하다'] },
  { word: '傍ら',    meanings: ['곁', '옆', '한편으로'] },
  { word: '優位',    meanings: ['우위', '우월', '우세'] },
  { word: '優先',    meanings: ['우선', '우선 사항'] },
  { word: '優勢',    meanings: ['우세', '우월한 힘'] },
  { word: '優美',    meanings: ['우아함', '우미', '아름다움'] },
  { word: '充実',    meanings: ['충실', '알차다', '완전함'] },
  { word: '兆し',    meanings: ['전조', '조짐', '징후'] },
  { word: '全盛',    meanings: ['전성', '전성기', '절정'] },
  { word: '公演',    reading: 'こうえん', meanings: ['공연', '상연', '퍼포먼스'] },
  { word: '公用',    meanings: ['공용', '공적 용도'] },
  { word: '公立',    meanings: ['공립', '국공립'] },
  { word: '公開',    meanings: ['공개', '공개하다', '대중에 공개'] },
  { word: '共鳴',    meanings: ['공명', '공감', '울림'] },
  { word: '兵士',    meanings: ['병사', '군인', '전사'] },
  { word: '其れ',    meanings: ['그것', '그', '저것'] },
  { word: '其処',    meanings: ['거기', '그곳', '저기'] },
  { word: '其方',    meanings: ['그쪽', '거기', '그 방향'] },
  { word: '内乱',    meanings: ['내란', '반란', '내전'] },
  { word: '内訳',    meanings: ['내역', '항목별 내용', '명세'] },
  { word: '円満',    meanings: ['원만하다', '평화롭다', '원만한'] },
  { word: '円滑',    meanings: ['원활하다', '매끄럽다', '순조롭다'] },
  { word: '再現',    meanings: ['재현', '재현하다', '다시 나타남'] },
  { word: '再生',    meanings: ['재생', '부활', '다시 살아남'] },
  { word: '再発',    meanings: ['재발', '다시 발생함'] },
  { word: '冒頭',    meanings: ['서두', '시작', '첫머리'] },
  { word: '写し',    meanings: ['복사', '사본', '복제'] },
  { word: '前もって', meanings: ['미리', '사전에', '먼저'] },
  { word: '前売り',  meanings: ['예매', '선행 판매'] },
  { word: '前提',    meanings: ['전제', '전제 조건', '가정'] },
  { word: '割り当て', meanings: ['할당', '배정', '과제'] },
  { word: '割引',    reading: 'わりびき', meanings: ['할인', '세일', '디스카운트'] },
  { word: '創刊',    meanings: ['창간', '창간하다'] },
  { word: '助詞',    meanings: ['조사', '도움말'] },
  { word: '動力',    meanings: ['동력', '원동력', '구동력'] },
  { word: '動揺',    meanings: ['동요', '흔들림', '불안'] },
  { word: '募金',    meanings: ['모금', '기부금 모집'] },
  { word: '勤勉',    meanings: ['근면하다', '성실하다', '부지런하다'] },
  { word: '化石',    meanings: ['화석', '석화'] },
  { word: '匹',     meanings: ['~마리', '(동물 세는 단위)'] },
  { word: '匹敵',    meanings: ['필적하다', '대등하다', '맞먹다'] },
  { word: '区画',    meanings: ['구획', '구역', '분할'] },
  { word: '協調',    meanings: ['협조', '협력', '조화'] },
  { word: '単一',    meanings: ['단일', '하나의', '단독'] },
  { word: '単独',    meanings: ['단독', '혼자', '독립적'] },
  { word: '占領',    meanings: ['점령', '점령하다'] },
  { word: '危害',    meanings: ['위해', '위험', '해를 끼침'] },
  { word: '即ち',    meanings: ['즉', '다시 말하면', '곧'] },
  { word: '参照',    meanings: ['참조', '참고', '상의'] },
  { word: '参議院',  meanings: ['참의원', '상원'] },
  { word: '反乱',    meanings: ['반란', '폭동', '봉기'] },
  { word: '反撃',    meanings: ['반격', '역습'] },
  { word: '反発',    meanings: ['반발', '반대', '반동'] },
  { word: '収まる',  meanings: ['수습되다', '안정되다', '들어가다'] },
  { word: '収支',    meanings: ['수지', '수입과 지출', '손익'] },
  { word: '収益',    meanings: ['수익', '수입', '이익'] },
  { word: '取りあえず', meanings: ['우선', '일단', '먼저'] },
  { word: '取り戻す', meanings: ['되찾다', '회복하다', '되돌리다'] },
  { word: '取り締まり', meanings: ['단속', '통제', '규제'] },
  { word: '取り除く', meanings: ['제거하다', '없애다', '치우다'] },
  { word: '取材',    meanings: ['취재', '정보 수집', '인터뷰'] },
  { word: '受け止める', meanings: ['받아들이다', '받아내다', '수용하다'] },
  { word: '古代',    meanings: ['고대', '옛날', '먼 과거'] },
  { word: '可也',    meanings: ['상당히', '꽤', '제법'] },
  { word: '可愛い',  meanings: ['귀엽다', '사랑스럽다'] },
  { word: '可愛らしい', meanings: ['사랑스럽다', '귀엽다', '아기자기하다'] },
  { word: '台無し',  meanings: ['망침', '엉망이 됨', '물거품'] },
  { word: '合致',    meanings: ['합치', '일치', '부합'] },
  { word: '同士',    meanings: ['같은 처지의 사람들', '동료', '동지'] },
  { word: '同志',    meanings: ['동지', '같은 생각을 가진 사람'] },
  { word: '同感',    meanings: ['동감', '공감', '같은 느낌'] },
  { word: '名誉',    meanings: ['명예', '영예', '명성'] },
  { word: '向上',    meanings: ['향상', '개선', '발전'] },
  { word: '告白',    meanings: ['고백', '백하다', '솔직히 말하다'] },
  { word: '喋る',    meanings: ['이야기하다', '수다 떨다', '말하다'] },
  { word: '喧しい',  meanings: ['시끄럽다', '소란스럽다', '떠들썩하다'] },
  { word: '器',     meanings: ['그릇', '용기', '그릇(능력)'] },
  { word: '回収',    meanings: ['회수', '수거', '거둬들임'] },
  { word: '回路',    meanings: ['회로', '순환로'] },
  { word: '固有',    meanings: ['고유한', '특유의', '독특한'] },
  { word: '国連',    meanings: ['유엔', '국제연합'] },
  { word: '処置',    meanings: ['처치', '조치', '대처'] },
  { word: '処罰',    meanings: ['처벌', '징벌'] },
  { word: '凶作',    meanings: ['흉작', '흉년'] },
  { word: '出世',    meanings: ['출세', '성공', '출세하다'] },
  { word: '出演',    meanings: ['출연', '출장', '등장'] },
  { word: '出費',    meanings: ['지출', '출비', '비용'] },
  { word: '分担',    meanings: ['분담', '나눠서 담당함'] },
  { word: '刑',     meanings: ['형벌', '처벌', '형'] },
  { word: '刑罰',    meanings: ['형벌', '처벌'] },
  { word: '削減',    meanings: ['삭감', '감축', '절감'] },
  { word: '利子',    meanings: ['이자', '이율', '이자율'] },
  { word: '制する',  meanings: ['제어하다', '제압하다', '통제하다'] },
  { word: '制約',    meanings: ['제약', '한정', '제한'] },
  { word: '協定',    meanings: ['협정', '합의', '약정'] },
  { word: '促進',    meanings: ['촉진', '촉구', '장려'] },
  { word: '兎角',    meanings: ['이러쿵저러쿵', '여러 가지', '어쨌든'] },
  { word: '品質',    meanings: ['품질', '질', '성질'] },
  { word: '員',     meanings: ['직원', '성원', '구성원'] },
  { word: '回路',    meanings: ['회로', '순환 경로'] },
  { word: '兆し',    meanings: ['전조', '조짐', '징조'] },
];

// ─── 메인 ────────────────────────────────────────────────────────────
async function main() {
  console.log('📋 전체 카드 로드 중...');

  const allCards: Array<{ id: string; word: string; readings: string[]; meanings: string[] }> = [];
  let from = 0;
  while (true) {
    const { data } = await supabase
      .from('cards').select('id, word, readings, meanings')
      .range(from, from + 999);
    if (!data?.length) break;
    allCards.push(...data);
    if (data.length < 1000) break;
    from += 1000;
  }
  console.log(`  총 ${allCards.length}개 로드됨\n`);

  // word → id 매핑 (완전 교체용)
  const wordMap = new Map<string, typeof allCards[0]>();
  allCards.forEach(c => {
    const key = c.readings?.[0] ? `${c.word}__${c.readings[0]}` : c.word;
    wordMap.set(c.word, c);
    wordMap.set(key, c);
  });

  const updates: Map<string, string[]> = new Map(); // id → new meanings

  // ─── 1단계: 완전 교체 ───────────────────────────────────────────
  console.log('🔄 완전 교체 처리 중...');
  let replaceCount = 0;
  for (const fix of FULL_REPLACEMENTS) {
    const key = fix.reading ? `${fix.word}__${fix.reading}` : fix.word;
    const card = wordMap.get(key) || wordMap.get(fix.word);
    if (!card) { console.warn(`  ⚠️  못 찾음: ${fix.word}`); continue; }
    updates.set(card.id, fix.meanings);
    replaceCount++;
  }
  console.log(`  ${replaceCount}개 완전 교체 예정\n`);

  // ─── 2단계: 노이즈 토큰 제거 ──────────────────────────────────
  console.log('🧹 노이즈 토큰 제거 중...');
  let noiseCount = 0;
  for (const card of allCards) {
    if (updates.has(card.id)) continue; // 이미 완전 교체 대상

    let meanings = [...card.meanings];
    let changed = false;

    // 단순 노이즈 제거
    for (const token of NOISE_TOKENS) {
      const before = meanings.length;
      meanings = meanings.filter(m => m !== token);
      if (meanings.length !== before) changed = true;
    }

    // 예외 처리가 있는 노이즈 제거
    for (const { token, allowedWords } of NOISE_WITH_EXCEPTIONS) {
      const isAllowed = allowedWords.some(w => card.word.includes(w) || (card.readings?.[0] || '').includes(w));
      if (!isAllowed) {
        const before = meanings.length;
        meanings = meanings.filter(m => !m.includes(token) || m.length > token.length + 2);
        if (meanings.length !== before) changed = true;
      }
    }

    if (changed && meanings.length > 0) {
      updates.set(card.id, meanings);
      noiseCount++;
    }
  }
  console.log(`  ${noiseCount}개 노이즈 제거 예정\n`);

  // ─── DB 저장 ─────────────────────────────────────────────────────
  console.log(`💾 총 ${updates.size}개 업데이트 시작...\n`);
  let ok = 0, fail = 0;
  const entries = [...updates.entries()];
  const BATCH = 50;

  for (let i = 0; i < entries.length; i += BATCH) {
    const batch = entries.slice(i, i + BATCH);
    await Promise.all(batch.map(async ([id, meanings]) => {
      const { error } = await supabase.from('cards').update({ meanings }).eq('id', id);
      if (error) { console.warn(`⚠️  실패 ${id}: ${error.message}`); fail++; }
      else ok++;
    }));
    const pct = (Math.min(i + BATCH, entries.length) / entries.length * 100).toFixed(1);
    process.stdout.write(`\r  진행: ${Math.min(i + BATCH, entries.length)}/${entries.length} (${pct}%)`);
  }
  console.log('\n');

  console.log('─'.repeat(50));
  console.log(`✅ 완료: ${ok}개 수정, ${fail}개 실패`);
  console.log(`   - 완전 교체: ${replaceCount}개`);
  console.log(`   - 노이즈 제거: ${noiseCount}개`);
}

main().catch(err => {
  console.error('❌ 오류:', err.message);
  process.exit(1);
});
