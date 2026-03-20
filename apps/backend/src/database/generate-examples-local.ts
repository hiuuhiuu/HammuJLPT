/**
 * Tatoeba 로컬 데이터로 예문 생성 (API 호출 없음, 빠름)
 *
 * 사전 준비: tatoeba/ 폴더에 jpn_sentences.tsv, kor_sentences.tsv, links.csv 필요
 * 실행: npx ts-node src/database/generate-examples-local.ts
 */

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';
import * as readline from 'readline';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const DATA_DIR = path.join(__dirname, 'tatoeba');
const NO_EXAMPLE_FILE = path.join(__dirname, 'no-example-cards.json');

async function readTsv(file: string): Promise<Map<number, string>> {
  const map = new Map<number, string>();
  const stream = fs.createReadStream(path.join(DATA_DIR, file), 'utf-8');
  const rl = readline.createInterface({ input: stream });
  for await (const line of rl) {
    const parts = line.split('\t');
    if (parts.length >= 3) {
      map.set(parseInt(parts[0], 10), parts[2]);
    }
  }
  return map;
}

async function readLinks(): Promise<Map<number, number[]>> {
  // links.csv: id1 \t id2 (id1의 번역이 id2)
  const map = new Map<number, number[]>();
  const stream = fs.createReadStream(path.join(DATA_DIR, 'links.csv'), 'utf-8');
  const rl = readline.createInterface({ input: stream });
  for await (const line of rl) {
    const parts = line.split('\t');
    if (parts.length >= 2) {
      const id1 = parseInt(parts[0], 10);
      const id2 = parseInt(parts[1], 10);
      if (!map.has(id1)) map.set(id1, []);
      map.get(id1)!.push(id2);
    }
  }
  return map;
}

function findExample(
  word: string,
  reading: string,
  jpnSentences: Map<number, string>,
  korSentences: Map<number, string>,
  links: Map<number, number[]>,
): { sentence: string; translation: string } | null {
  // 한자 부분만 추출 (동사 활용형 대응)
  const kanjiOnly = word.replace(/[\u3041-\u3096\u30A0-\u30FFa-zA-Z\s]/g, '');

  let bestMatch: { sentence: string; translation: string; score: number } | null = null;

  for (const [jpnId, sentence] of jpnSentences) {
    // 길이 필터
    if (sentence.length < 4 || sentence.length > 50) continue;

    // 단어 포함 여부 체크
    const containsWord =
      sentence.includes(word) ||
      (reading && sentence.includes(reading)) ||
      (kanjiOnly.length >= 2 && sentence.includes(kanjiOnly));
    if (!containsWord) continue;

    // 한국어 번역 찾기
    const linkedIds = links.get(jpnId);
    if (!linkedIds) continue;

    for (const linkedId of linkedIds) {
      const korText = korSentences.get(linkedId);
      if (!korText) continue;

      // 점수: word 정확 매치 > reading 매치 > kanji 매치
      // 짧은 문장 선호 (학습용)
      let score = 100 - sentence.length; // 짧을수록 높은 점수
      if (sentence.includes(word)) score += 50;
      if (reading && sentence.includes(reading)) score += 30;

      if (!bestMatch || score > bestMatch.score) {
        bestMatch = { sentence, translation: korText, score };
      }

      // 충분히 좋은 매치면 바로 반환
      if (score > 120) return { sentence: bestMatch.sentence, translation: bestMatch.translation };
    }
  }

  return bestMatch ? { sentence: bestMatch.sentence, translation: bestMatch.translation } : null;
}

async function main() {
  console.log('📖 Tatoeba 로컬 데이터 로드 중...\n');

  const [jpnSentences, korSentences, links] = await Promise.all([
    readTsv('jpn_sentences.tsv'),
    readTsv('kor_sentences.tsv'),
    readLinks(),
  ]);

  console.log(`  일본어 문장: ${jpnSentences.size}개`);
  console.log(`  한국어 문장: ${korSentences.size}개`);
  console.log(`  링크: ${links.size}개\n`);

  // 한국어 문장 ID 셋 (빠른 lookup)
  const korIds = new Set(korSentences.keys());

  // 예문 없는 카드 조회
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

  // 배치 업데이트용
  const BATCH_SIZE = 50;
  let batch: Array<{ id: string; examples: any[] }> = [];

  for (let i = 0; i < allCards.length; i++) {
    const card = allCards[i];
    const reading = (card.readings ?? [])[0] ?? '';

    const example = findExample(card.word, reading, jpnSentences, korSentences, links);

    if (example) {
      batch.push({ id: card.id, examples: [example] });
      success++;
    } else {
      skipped++;
      noExample.push(card);
    }

    // 배치 저장
    if (batch.length >= BATCH_SIZE || i === allCards.length - 1) {
      if (batch.length > 0) {
        // Supabase는 bulk upsert 지원
        for (const item of batch) {
          await supabase
            .from('cards')
            .update({ examples: item.examples })
            .eq('id', item.id);
        }
        batch = [];
      }

      const pct = (((i + 1) / allCards.length) * 100).toFixed(1);
      console.log(`  📊 [${i + 1}/${allCards.length}] ${pct}% — 성공 ${success} / 없음 ${skipped}`);
    }
  }

  // 예문 없는 카드 저장
  fs.writeFileSync(NO_EXAMPLE_FILE, JSON.stringify(noExample, null, 2), 'utf-8');

  console.log('\n─────────────────────────────────');
  console.log(`✅ 예문 생성 완료: ${success}개`);
  console.log(`⏭️  예문 없음 (별도 저장): ${skipped}개`);
  console.log(`📄 미완료 목록 → ${NO_EXAMPLE_FILE}`);
}

main().catch((err) => {
  console.error('❌ 오류:', err.message);
  process.exit(1);
});
