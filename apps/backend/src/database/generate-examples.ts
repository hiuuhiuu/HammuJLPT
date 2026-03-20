/**
 * Tatoeba 오픈소스 예문 DB로 예문 자동 생성
 *
 * 흐름:
 *   1. examples가 없는 카드 전체 조회
 *   2. 각 단어를 Tatoeba API로 검색 → 일본어+한국어 예문 추출
 *   3. examples 컬럼에 저장
 *   4. 예문을 못 찾은 단어는 no-example-cards.json에 별도 저장
 *
 * 실행: npx ts-node src/database/generate-examples.ts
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

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const TATOEBA_BASE = 'https://tatoeba.org/en/api_v0/search';
const NO_EXAMPLE_FILE = path.join(__dirname, 'no-example-cards.json');
const CONCURRENCY = 5; // 동시 요청 수

interface TatoebaResult {
  results: Array<{
    text: string;
    translations: Array<Array<{ lang: string; text: string }>>;
  }>;
}

async function fetchExample(
  word: string,
  reading: string,
): Promise<{ sentence: string; translation: string } | null> {
  // 히라가나 reading으로 먼저 검색, 없으면 word(한자)로 재검색
  const queries = [reading, word].filter(Boolean);

  for (const q of queries) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const url = `${TATOEBA_BASE}?query=${encodeURIComponent(q)}&from=jpn&to=kor&sort=relevance&limit=10`;
      const res = await fetch(url, {
        headers: { 'Accept': 'application/json', 'Connection': 'close' },
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!res.ok) continue;

      const data: TatoebaResult = await res.json();
      if (!data.results?.length) continue;

      // 한국어 번역이 있는 첫 번째 예문 선택
      for (const result of data.results) {
        const sentence = result.text?.trim();
        if (!sentence) continue;

        // 너무 길거나 짧은 예문 제외
        if (sentence.length < 3 || sentence.length > 60) continue;

        // 검색어(한자 어간 or reading)가 예문에 실제로 포함돼야 함
        // 동사 활용형 대응: 한자 부분만 추출해서 체크 (送る→送)
        const kanjiOnly = word.replace(/[\u3041-\u3096\u30A0-\u30FFa-zA-Z\s]/g, '');
        const containsWord =
          sentence.includes(word) ||
          sentence.includes(reading) ||
          (kanjiOnly.length >= 1 && sentence.includes(kanjiOnly));
        if (!containsWord) continue;

        // 한국어 번역 찾기 (translations는 배열의 배열)
        let translation: string | null = null;
        for (const group of result.translations ?? []) {
          const kor = group.find((t) => t.lang === 'kor');
          if (kor?.text) { translation = kor.text.trim(); break; }
        }

        if (!translation) continue;
        return { sentence, translation };
      }

      // 한국어 번역이 없으면 영어 번역 fallback
      for (const result of data.results) {
        const sentence = result.text?.trim();
        if (!sentence || sentence.length < 3 || sentence.length > 60) continue;

        const kanjiOnly2 = word.replace(/[\u3041-\u3096\u30A0-\u30FFa-zA-Z\s]/g, '');
        const containsWord2 =
          sentence.includes(word) ||
          sentence.includes(reading) ||
          (kanjiOnly2.length >= 1 && sentence.includes(kanjiOnly2));
        if (!containsWord2) continue;

        for (const group of result.translations ?? []) {
          const eng = group.find((t) => t.lang === 'eng');
          if (eng?.text) {
            return { sentence, translation: eng.text.trim() };
          }
        }
      }
    } catch (_) {
      clearTimeout(timer);
      // 네트워크 오류 / 타임아웃 → 다음 query 시도
    }
  }

  return null;
}

async function main() {
  console.log('📖 예문 생성 시작 (Tatoeba API)...\n');

  // 예문 없는 카드 전체 수집 (페이지네이션)
  const allCards: Array<{ id: string; word: string; readings: string[] }> = [];
  let from = 0;
  const PAGE = 1000;

  while (true) {
    const { data, error } = await supabase
      .from('cards')
      .select('id, word, readings')
      .or('examples.is.null,examples.eq.[]')
      .order('cert_level')
      .order('word')
      .range(from, from + PAGE - 1);

    if (error) { console.error(error); break; }
    if (!data?.length) break;
    allCards.push(...data);
    if (data.length < PAGE) break;
    from += PAGE;
  }

  console.log(`대상 카드: ${allCards.length}개\n`);

  const noExample: Array<{ id: string; word: string; readings: string[] }> = [];
  let success = 0;
  let skipped = 0;
  let done = 0;

  // CONCURRENCY 단위로 병렬 처리
  for (let i = 0; i < allCards.length; i += CONCURRENCY) {
    const batch = allCards.slice(i, i + CONCURRENCY);

    await Promise.all(batch.map(async (card) => {
      const reading = (card.readings ?? [])[0] ?? '';
      const example = await fetchExample(card.word, reading);
      done++;

      if (example) {
        const { error } = await supabase
          .from('cards')
          .update({ examples: [example] })
          .eq('id', card.id);

        if (error) {
          console.warn(`  ⚠️  ${card.word} DB 저장 실패: ${error.message}`);
          noExample.push(card);
        } else {
          success++;
          if (success % 100 === 0 || success <= 3) {
            console.log(`  ✅ [${done}/${allCards.length}] ${card.word} → "${example.sentence}"`);
          }
        }
      } else {
        skipped++;
        noExample.push(card);
      }
    }));

    // 배치 완료마다 진행률 출력
    if (i % (CONCURRENCY * 10) === 0) {
      const pct = ((done / allCards.length) * 100).toFixed(1);
      console.log(`  📊 진행: ${done}/${allCards.length} (${pct}%) — 성공 ${success} / 없음 ${skipped}`);
    }

    // 배치 간 짧은 대기 (rate limit 방지)
    await sleep(200);
  }

  // 예문 없는 카드 저장
  fs.writeFileSync(NO_EXAMPLE_FILE, JSON.stringify(noExample, null, 2), 'utf-8');

  console.log('\n─────────────────────────────────');
  console.log(`✅ 예문 생성 완료: ${success}개`);
  console.log(`⏭️  예문 없음 (별도 저장): ${skipped}개`);
  console.log(`📄 미완료 목록 → ${NO_EXAMPLE_FILE}`);
  console.log('\n다음 단계: npm run generate:audio 로 예문 TTS 생성');
}

main().catch((err) => {
  console.error('❌ 오류:', err.message);
  process.exit(1);
});
