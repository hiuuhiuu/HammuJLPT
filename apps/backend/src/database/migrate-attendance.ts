import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

async function main() {
  console.log('출석 컬럼 마이그레이션 시작...');

  const { error } = await supabase.rpc('exec_sql', {
    sql: `ALTER TABLE users ADD COLUMN IF NOT EXISTS last_attendance_at TIMESTAMPTZ;`,
  });

  if (error) {
    // exec_sql RPC 없는 경우 — 직접 insert/update로 존재 여부 확인
    console.log('ℹ️  RPC 없음, 컬럼 존재 여부 쿼리로 확인...');
    const { data } = await supabase
      .from('users')
      .select('last_attendance_at')
      .limit(1);
    if (data !== null) {
      console.log('✅ last_attendance_at 컬럼 이미 존재함');
    } else {
      console.error('❌ 컬럼 없음 — Supabase 대시보드에서 직접 추가 필요:');
      console.error('   ALTER TABLE users ADD COLUMN last_attendance_at TIMESTAMPTZ;');
      process.exit(1);
    }
  } else {
    console.log('✅ last_attendance_at 컬럼 추가 완료');
  }

  process.exit(0);
}

main().catch((err) => {
  console.error('❌', err.message);
  process.exit(1);
});
