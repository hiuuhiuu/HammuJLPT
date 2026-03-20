import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  const { data, error } = await supabase.auth.admin.updateUserById(
    'e578bdda-133d-4947-9bd5-3e3580bc436e', // test@hjlpt.com uid
    { password: 'test1234!' }
  );
  if (error) { console.error('실패:', error); return; }
  console.log('✅ 비밀번호 변경 완료:', data.user?.email);
}

main().catch(console.error);
