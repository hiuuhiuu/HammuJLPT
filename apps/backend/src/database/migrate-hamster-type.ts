/**
 * hamsters 테이블에 hamster_type 컬럼 추가
 * 실행: npm run migrate:hamster-type --prefix apps/backend
 */
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const SUPABASE_URL = process.env.SUPABASE_URL!;
const SERVICE_KEY  = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const SQL = `ALTER TABLE hamsters ADD COLUMN IF NOT EXISTS hamster_type TEXT NOT NULL DEFAULT 'golden' CHECK (hamster_type IN ('golden','panda','dwarf','cream','robo'));`;

async function main() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/exec_sql`, {
    method: 'POST',
    headers: {
      'apikey': SERVICE_KEY,
      'Authorization': `Bearer ${SERVICE_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ sql: SQL }),
  });

  if (res.ok) {
    console.log('✅ hamster_type 컬럼 추가 완료');
  } else {
    const text = await res.text();
    console.log('');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📋 Supabase Dashboard > SQL Editor에서 실행하세요:');
    console.log('');
    console.log(SQL);
    console.log('');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🔗 https://supabase.com/dashboard/project/lypyratjzlvohkrmlsnr/sql');
    if (text) console.log(`(오류: ${text})`);
  }

  process.exit(0);
}

main().catch(console.error);
