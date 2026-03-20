/**
 * 테스트 계정 생성
 * 이메일: test@hjlpt.com / 비밀번호: test1234!
 * 실행: npm run seed:testuser --prefix apps/backend
 */
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const TEST_EMAIL = 'test@hjlpt.com';
const TEST_PASSWORD = 'test1234!';
const TEST_NICKNAME = '테스트햄찌';
const TEST_JLPT = 'N5';

async function createTestUser() {
  console.log(`테스트 계정 생성 중... (${TEST_EMAIL})`);

  // 1. Supabase Auth 유저 생성
  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email: TEST_EMAIL,
    password: TEST_PASSWORD,
    email_confirm: true,
  });

  if (authError) {
    if (authError.message.includes('already been registered')) {
      console.log('⚠️  이미 존재하는 계정입니다. 기존 계정을 사용하세요.');
      console.log(`\n📧 이메일: ${TEST_EMAIL}`);
      console.log(`🔑 비밀번호: ${TEST_PASSWORD}`);
      return;
    }
    console.error('Auth 오류:', authError.message);
    process.exit(1);
  }

  const supabaseUid = authData.user.id;
  console.log(`Auth 유저 생성 완료 (uid: ${supabaseUid})`);

  // 2. users 테이블 행 생성
  const { data: user, error: userError } = await supabase
    .from('users')
    .insert({
      supabase_uid: supabaseUid,
      email: TEST_EMAIL,
      nickname: TEST_NICKNAME,
      jlpt_level: TEST_JLPT,
      xp: 120,
      coins: 25,
      streak_days: 3,
    })
    .select()
    .single();

  if (userError) {
    console.error('users 오류:', userError.message);
    process.exit(1);
  }
  console.log(`users 행 생성 완료 (id: ${user.id})`);

  // 3. hamsters 테이블 행 생성
  const { error: hamsterError } = await supabase
    .from('hamsters')
    .insert({ user_id: user.id });

  if (hamsterError) {
    console.error('hamsters 오류:', hamsterError.message);
    process.exit(1);
  }
  console.log('hamsters 행 생성 완료');

  // 4. 초기 업적 부여 (first_study, streak_3)
  await supabase.from('achievements').insert([
    { user_id: user.id, type: 'first_study' },
    { user_id: user.id, type: 'xp_100' },
  ]);
  console.log('초기 업적 부여 완료');

  console.log('\n✅ 테스트 계정 생성 완료!');
  console.log(`📧 이메일: ${TEST_EMAIL}`);
  console.log(`🔑 비밀번호: ${TEST_PASSWORD}`);
  console.log(`👤 닉네임: ${TEST_NICKNAME} | 레벨: ${TEST_JLPT}`);
  console.log(`⭐ XP: 120 | 💰 코인: 25 | 🔥 스트릭: 3일`);
}

createTestUser().then(() => process.exit(0));
