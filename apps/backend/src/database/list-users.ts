import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  // users 테이블
  const { data: users, error } = await supabase
    .from('users')
    .select('id, supabase_uid, nickname, jlpt_level, created_at');
  if (error) { console.error(error); return; }
  console.log(`\nusers 테이블 (${users?.length}개):`);
  for (const u of users || []) {
    console.log(`  nickname: ${u.nickname} | level: ${u.jlpt_level} | uid: ${u.supabase_uid}`);
  }

  // Auth 유저
  const { data: authData, error: authErr } = await supabase.auth.admin.listUsers();
  if (authErr) { console.error(authErr); return; }
  console.log(`\nAuth 유저 (${authData.users.length}개):`);
  for (const u of authData.users) {
    console.log(`  email: ${u.email} | uid: ${u.id}`);
  }
}

main().catch(console.error);
