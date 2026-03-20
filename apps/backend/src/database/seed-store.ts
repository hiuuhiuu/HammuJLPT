/**
 * 상점 아이템 시드 데이터
 * 실행: npm run seed:store (apps/backend 디렉토리에서)
 */
import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

const storeItems = [
  // Outfits
  {
    name: '기본 의상',
    description: '귀여운 햄스터 기본 의상',
    category: 'outfit',
    price_coins: 0,
    image_key: 'outfit_default',
    unlock_condition: null,
  },
  {
    name: '왕관 의상',
    description: '황금 왕관을 쓴 위엄있는 햄스터',
    category: 'outfit',
    price_coins: 100,
    image_key: 'outfit_crown',
    unlock_condition: null,
  },
  {
    name: '사무라이 의상',
    description: '멋진 갑옷을 입은 사무라이 햄스터',
    category: 'outfit',
    price_coins: 200,
    image_key: 'outfit_samurai',
    unlock_condition: null,
  },
  {
    name: '학자 의상',
    description: '박사 가운을 입은 학자 햄스터',
    category: 'outfit',
    price_coins: 300,
    image_key: 'outfit_scholar',
    unlock_condition: null,
  },
  // Accessories
  {
    name: '동그란 안경',
    description: '귀여운 동그란 안경',
    category: 'accessory',
    price_coins: 30,
    image_key: 'acc_glasses_round',
    unlock_condition: null,
  },
  {
    name: '빨간 리본',
    description: '사랑스러운 빨간 리본',
    category: 'accessory',
    price_coins: 30,
    image_key: 'acc_ribbon_red',
    unlock_condition: null,
  },
  {
    name: '줄무늬 스카프',
    description: '따뜻한 줄무늬 스카프',
    category: 'accessory',
    price_coins: 50,
    image_key: 'acc_scarf_stripe',
    unlock_condition: null,
  },
  {
    name: '벚꽃 머리핀',
    description: '예쁜 벚꽃 모양 머리핀',
    category: 'accessory',
    price_coins: 80,
    image_key: 'acc_hairpin_sakura',
    unlock_condition: null,
  },
  {
    name: '별 지팡이',
    description: '마법 별 지팡이',
    category: 'accessory',
    price_coins: 150,
    image_key: 'acc_wand_star',
    unlock_condition: null,
  },
  // Room themes
  {
    name: '아늑한 기본 방',
    description: '포근한 기본 방',
    category: 'room_theme',
    price_coins: 0,
    image_key: 'room_default',
    unlock_condition: null,
  },
  {
    name: '다다미 일본식 방',
    description: '전통 다다미와 장지문이 있는 일본식 방',
    category: 'room_theme',
    price_coins: 150,
    image_key: 'room_japanese',
    unlock_condition: null,
  },
  {
    name: '책이 가득한 도서관',
    description: '지식이 넘치는 도서관 방',
    category: 'room_theme',
    price_coins: 200,
    image_key: 'room_library',
    unlock_condition: null,
  },
  {
    name: '벚꽃 정원',
    description: '벚꽃이 만발한 봄 정원',
    category: 'room_theme',
    price_coins: 300,
    image_key: 'room_sakura_garden',
    unlock_condition: null,
  },
];

async function seedStore() {
  console.log('🏪 상점 아이템 시드 시작...');

  // 기존 데이터 확인
  const { data: existing } = await supabase.from('store_items').select('id');
  if (existing && existing.length > 0) {
    console.log(`ℹ️  이미 ${existing.length}개의 아이템이 있습니다. 추가하지 않습니다.`);
    return;
  }

  const { data, error } = await supabase.from('store_items').insert(storeItems).select();
  if (error) {
    console.error('❌ 시드 실패:', error.message);
    process.exit(1);
  }

  console.log(`✅ ${data?.length ?? 0}개의 상점 아이템 삽입 완료`);
}

seedStore().catch(console.error);
