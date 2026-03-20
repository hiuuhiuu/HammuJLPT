/**
 * cards 테이블에 audio_url 컬럼 추가
 * 실행: npm run migrate:audio-url --prefix apps/backend
 */
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const SUPABASE_URL = process.env.SUPABASE_URL!;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;

async function main() {
  // Supabase Management API로 직접 SQL 실행
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/rpc/exec_sql`,
    {
      method: 'POST',
      headers: {
        'apikey': SERVICE_KEY,
        'Authorization': `Bearer ${SERVICE_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sql: 'ALTER TABLE cards ADD COLUMN IF NOT EXISTS audio_url text;' }),
    },
  );

  if (res.ok) {
    console.log('✅ audio_url 컬럼 추가 완료');
  } else {
    // exec_sql RPC가 없으면 Supabase Dashboard에서 직접 실행 안내
    console.log('');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📋 Supabase Dashboard > SQL Editor에서 실행하세요:');
    console.log('');
    console.log('  ALTER TABLE cards ADD COLUMN IF NOT EXISTS audio_url text;');
    console.log('');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('');
    console.log('URL: https://supabase.com/dashboard/project/lypyratjzlvohkrmlsnr/sql');
  }

  process.exit(0);
}

main().catch(console.error);
