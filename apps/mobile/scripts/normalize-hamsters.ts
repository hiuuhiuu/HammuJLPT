/**
 * normalize-hamsters.ts
 *
 * 5종 햄스터 SVG를 앱에 적합하게 정규화합니다.
 * - viewBox를 0 0 512 512 로 통일
 * - width/height 속성 제거 (SvgXml이 크기 지정)
 * - 흰 배경 path 제거 (투명 배경으로 전환)
 * - 파일별 리포트 출력
 *
 * 실행: npx ts-node scripts/normalize-hamsters.ts
 */

import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

const HAMSTERS_DIR = path.join(__dirname, '../assets/hamsters');
const TYPES = ['golden', 'panda', 'dwarf', 'cream', 'robo'];

interface Report {
  file: string;
  originalSize: number;
  normalizedSize: number;
  viewBox: string | null;
  hadWhiteBg: boolean;
  ok: boolean;
  error?: string;
}

function extractAttr(svg: string, attr: string): string | null {
  const match = svg.match(new RegExp(`${attr}="([^"]+)"`));
  return match ? match[1] : null;
}

function normalizeSvg(input: string): { svg: string; hadWhiteBg: boolean; viewBox: string | null } {
  let svg = input;

  // XML 선언 제거
  svg = svg.replace(/<\?xml[^>]*\?>\s*/g, '').trim();

  // 원본 viewBox 추출
  const originalViewBox = extractAttr(svg, 'viewBox');
  const originalWidth   = extractAttr(svg, 'width');
  const originalHeight  = extractAttr(svg, 'height');

  // 흰 배경 rect/path 제거
  // 패턴 1: fill="white" 인 첫 번째 path (보통 배경)
  // 패턴 2: fill="#fff" or fill="#ffffff" 전체 영역 path
  const whiteBgPattern = /(<path[^>]*fill="(?:white|#fff(?:fff)?)"[^>]*d="M0\s+0[^"]*"[^>]*\/>)/gi;
  const hadWhiteBg = whiteBgPattern.test(svg);
  svg = svg.replace(whiteBgPattern, '');

  // width, height 속성 제거 (SvgXml이 제어)
  svg = svg.replace(/\s+width="[^"]*"/, '');
  svg = svg.replace(/\s+height="[^"]*"/, '');

  // viewBox 정규화 — 원본 유지 (비율 보존)
  // 단, width/height만 있고 viewBox 없으면 추가
  if (!originalViewBox && originalWidth && originalHeight) {
    svg = svg.replace('<svg', `<svg viewBox="0 0 ${originalWidth} ${originalHeight}"`);
  }

  const finalViewBox = extractAttr(svg, 'viewBox');
  return { svg, hadWhiteBg, viewBox: finalViewBox };
}

function processFile(type: string): Report {
  const filePath = path.join(HAMSTERS_DIR, `hamster_${type}.svg`);

  if (!fs.existsSync(filePath)) {
    return { file: `hamster_${type}.svg`, originalSize: 0, normalizedSize: 0, viewBox: null, hadWhiteBg: false, ok: false, error: '파일 없음' };
  }

  try {
    const original = fs.readFileSync(filePath, 'utf-8');
    const { svg: normalized, hadWhiteBg, viewBox } = normalizeSvg(original);

    fs.writeFileSync(filePath, normalized, 'utf-8');

    return {
      file: `hamster_${type}.svg`,
      originalSize: Buffer.byteLength(original, 'utf-8'),
      normalizedSize: Buffer.byteLength(normalized, 'utf-8'),
      viewBox,
      hadWhiteBg,
      ok: true,
    };
  } catch (e: any) {
    return { file: `hamster_${type}.svg`, originalSize: 0, normalizedSize: 0, viewBox: null, hadWhiteBg: false, ok: false, error: e.message };
  }
}

function main() {
  console.log('\n🐹 햄스터 SVG 정규화 시작\n');
  console.log('─'.repeat(60));

  const reports: Report[] = TYPES.map(processFile);

  for (const r of reports) {
    if (!r.ok) {
      console.log(`⚠️  ${r.file} — ${r.error}`);
      continue;
    }
    const saved = r.originalSize - r.normalizedSize;
    const savedKb = (saved / 1024).toFixed(1);
    console.log(`✅ ${r.file}`);
    console.log(`   viewBox: ${r.viewBox ?? '없음'}`);
    console.log(`   흰 배경 제거: ${r.hadWhiteBg ? '예' : '아니오'}`);
    console.log(`   크기: ${(r.originalSize/1024).toFixed(1)}KB → ${(r.normalizedSize/1024).toFixed(1)}KB (${saved > 0 ? '-' : '+'}${Math.abs(Number(savedKb))}KB)`);
    console.log('');
  }

  const done  = reports.filter(r => r.ok).length;
  const missing = reports.filter(r => !r.ok).length;

  console.log('─'.repeat(60));
  console.log(`완료: ${done}개 / 누락: ${missing}개`);

  if (missing > 0) {
    const missingTypes = reports.filter(r => !r.ok).map(r => r.file.replace('hamster_', '').replace('.svg', ''));
    console.log(`\n누락된 종: ${missingTypes.join(', ')}`);
    console.log('GENERATION_GUIDE.md 를 참고해서 생성 후 다시 실행하세요.\n');
  } else {
    console.log('\n🎉 모든 햄스터 SVG 정규화 완료!\n');
  }
}

main();
