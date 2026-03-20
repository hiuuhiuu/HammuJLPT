/**
 * Google Translate API로 예문 한국어 번역 생성
 *
 * 흐름:
 *   1. no-example-cards.json 읽기 (예문 없는 카드 목록)
 *   2. 로컬 Tatoeba에서 단어 포함 일본어 예문 찾기
 *   3. 없으면 간단한 템플릿 문장 생성
 *   4. Google Translate로 일본어 → 한국어 번역
 *   5. DB 저장
 *
 * 실행: npx ts-node src/database/generate-examples-translate.ts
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

const GOOGLE_API_KEY = process.env.GOOGLE_TRANSLATE_API_KEY!;
const DATA_DIR = path.join(__dirname, 'tatoeba');
const NO_EXAMPLE_FILE = path.join(__dirname, 'no-example-cards.json');
const STILL_NO_EXAMPLE_FILE = path.join(__dirname, 'no-example-cards-final.json');

// ─── Tatoeba 로드 ───────────────────────────────────────────────
async function readTsv(file: string): Promise<Map<number, string>> {
  const map = new Map<number, string>();
  const stream = fs.createReadStream(path.join(DATA_DIR, file), 'utf-8');
  const rl = readline.createInterface({ input: stream });
  for await (const line of rl) {
    const parts = line.split('\t');
    if (parts.length >= 3) map.set(parseInt(parts[0], 10), parts[2]);
  }
  return map;
}

function findJpnSentence(
  word: string,
  reading: string,
  jpnSentences: Map<number, string>,
): string | null {
  const kanjiOnly = word.replace(/[\u3041-\u3096\u30A0-\u30FFa-zA-Z\s]/g, '');
  let best: { text: string; score: number } | null = null;

  for (const sentence of jpnSentences.values()) {
    if (sentence.length < 4 || sentence.length > 40) continue;

    const hasWord = sentence.includes(word);
    const hasReading = reading && sentence.includes(reading);
    const hasKanji = kanjiOnly.length >= 2 && sentence.includes(kanjiOnly);

    if (!hasWord && !hasReading && !hasKanji) continue;

    let score = 80 - sentence.length; // 짧을수록 좋음
    if (hasWord) score += 50;
    if (hasReading) score += 30;

    if (!best || score > best.score) best = { text: sentence, score };
    if (score > 110) break; // 충분히 좋으면 바로 반환
  }

  return best?.text ?? null;
}

// ─── 템플릿 예문 생성 (Tatoeba에 없는 경우) ─────────────────────
function makeTemplate(word: string, reading: string, wordType: string | null): string {
  const display = word || reading;

  if (wordType === 'verb') {
    // 동사: 기본형 그대로 사용
    return `${display}ことが大切です。`;
  } else if (wordType === 'adjective') {
    return `${display}と思います。`;
  } else {
    // 명사/표현 등
    return `${display}は大切です。`;
  }
}

// ─── Google Translate 배치 번역 ──────────────────────────────────
async function translateBatch(texts: string[]): Promise<string[]> {
  const url = `https://translation.googleapis.com/language/translate/v2?key=${GOOGLE_API_KEY}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ q: texts, source: 'ja', target: 'ko', format: 'text' }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Google Translate 오류: ${res.status} ${err}`);
  }

  const data = await res.json() as any;
  return data.data.translations.map((t: any) => t.translatedText as string);
}

// ─── 메인 ────────────────────────────────────────────────────────
async function main() {
  if (!GOOGLE_API_KEY) {
    console.error('❌ GOOGLE_TRANSLATE_API_KEY가 .env에 없습니다.');
    process.exit(1);
  }

  console.log('📖 Tatoeba 일본어 문장 로드 중...');
  const jpnSentences = await readTsv('jpn_sentences.tsv');
  console.log(`  일본어 문장: ${jpnSentences.size}개\n`);

  // 예문 없는 카드 읽기
  if (!fs.existsSync(NO_EXAMPLE_FILE)) {
    console.error(`❌ ${NO_EXAMPLE_FILE} 파일이 없습니다. generate-examples-local.ts를 먼저 실행하세요.`);
    process.exit(1);
  }

  // word_type도 필요하므로 DB에서 다시 조회
  const noExampleIds: string[] = JSON.parse(fs.readFileSync(NO_EXAMPLE_FILE, 'utf-8')).map((c: any) => c.id);
  console.log(`대상 카드: ${noExampleIds.length}개\n`);

  // 카드 상세 정보 조회 (word_type 포함)
  const allCards: Array<{ id: string; word: string; readings: string[]; word_type: string | null }> = [];
  for (let i = 0; i < noExampleIds.length; i += 100) {
    const chunk = noExampleIds.slice(i, i + 100);
    const { data } = await supabase
      .from('cards')
      .select('id, word, readings, word_type')
      .in('id', chunk);
    if (data) allCards.push(...data);
  }

  // ─── 배치 처리 ───────────────────────────────────────────────
  const TRANSLATE_BATCH = 100; // Google API 한 번에 최대 128개
  const DB_BATCH = 50;

  let success = 0;
  let templateUsed = 0;
  let failed = 0;
  const stillNoExample: typeof allCards = [];

  const pendingUpdates: Array<{ id: string; examples: any[] }> = [];

  // 번역 배치 준비
  const toTranslate: Array<{ card: typeof allCards[0]; jpnSentence: string; isTemplate: boolean }> = [];

  console.log('🔍 예문 검색 중...');
  for (const card of allCards) {
    const reading = (card.readings ?? [])[0] ?? '';
    const jpnSentence = findJpnSentence(card.word, reading, jpnSentences);

    if (jpnSentence) {
      toTranslate.push({ card, jpnSentence, isTemplate: false });
    } else {
      // 템플릿으로 대체
      const template = makeTemplate(card.word, reading, card.word_type);
      toTranslate.push({ card, jpnSentence: template, isTemplate: true });
      templateUsed++;
    }
  }
  console.log(`  Tatoeba 매칭: ${toTranslate.length - templateUsed}개 / 템플릿: ${templateUsed}개\n`);

  // 번역 실행 (배치)
  console.log('🌐 Google Translate 번역 중...');
  for (let i = 0; i < toTranslate.length; i += TRANSLATE_BATCH) {
    const batch = toTranslate.slice(i, i + TRANSLATE_BATCH);
    const sentences = batch.map(b => b.jpnSentence);

    try {
      const translations = await translateBatch(sentences);

      for (let j = 0; j < batch.length; j++) {
        const { card, jpnSentence } = batch[j];
        const translation = translations[j];
        if (translation) {
          pendingUpdates.push({
            id: card.id,
            examples: [{ sentence: jpnSentence, translation }],
          });
          success++;
        } else {
          stillNoExample.push(card);
          failed++;
        }
      }
    } catch (e: any) {
      console.error(`  ⚠️  번역 배치 실패 (${i}~${i + TRANSLATE_BATCH}):`, e.message);
      batch.forEach(b => { stillNoExample.push(b.card); failed++; });
    }

    const pct = (Math.min(i + TRANSLATE_BATCH, toTranslate.length) / toTranslate.length * 100).toFixed(1);
    process.stdout.write(`\r  번역 진행: ${Math.min(i + TRANSLATE_BATCH, toTranslate.length)}/${toTranslate.length} (${pct}%)`);

    // rate limit 방지
    await new Promise(r => setTimeout(r, 200));
  }
  console.log('\n');

  // DB 저장
  console.log('💾 DB 저장 중...');
  for (let i = 0; i < pendingUpdates.length; i += DB_BATCH) {
    const batch = pendingUpdates.slice(i, i + DB_BATCH);
    await Promise.all(batch.map(item =>
      supabase.from('cards').update({ examples: item.examples }).eq('id', item.id)
    ));
    const pct = (Math.min(i + DB_BATCH, pendingUpdates.length) / pendingUpdates.length * 100).toFixed(1);
    process.stdout.write(`\r  DB 저장: ${Math.min(i + DB_BATCH, pendingUpdates.length)}/${pendingUpdates.length} (${pct}%)`);
  }
  console.log('\n');

  // 최종 미처리 저장
  fs.writeFileSync(STILL_NO_EXAMPLE_FILE, JSON.stringify(stillNoExample, null, 2), 'utf-8');

  console.log('─────────────────────────────────');
  console.log(`✅ 번역 완료:      ${success}개`);
  console.log(`📝 템플릿 사용:   ${templateUsed}개`);
  console.log(`❌ 최종 실패:     ${failed}개`);
  if (failed > 0) console.log(`📄 실패 목록 → ${STILL_NO_EXAMPLE_FILE}`);
}

main().catch(err => {
  console.error('❌ 오류:', err.message);
  process.exit(1);
});
