-- H-JLPT Database Schema
-- PostgreSQL

-- =====================
-- USERS
-- =====================
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  supabase_uid TEXT UNIQUE NOT NULL,
  nickname TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  jlpt_level TEXT NOT NULL DEFAULT 'N5' CHECK (jlpt_level IN ('N1','N2','N3','N4','N5')),
  xp INTEGER NOT NULL DEFAULT 0,
  coins INTEGER NOT NULL DEFAULT 0,
  streak_days INTEGER NOT NULL DEFAULT 0,
  last_studied_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =====================
-- HAMSTERS
-- =====================
CREATE TABLE hamsters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  stage INTEGER NOT NULL DEFAULT 0 CHECK (stage BETWEEN 0 AND 5),
  -- 0:알, 1:아기, 2:어린이, 3:청소년, 4:성체, 5:시니어
  mood TEXT NOT NULL DEFAULT 'happy' CHECK (mood IN ('happy','sad','sleepy','excited','hungry')),
  last_fed_at TIMESTAMPTZ,
  accessories JSONB NOT NULL DEFAULT '[]',
  room_theme TEXT NOT NULL DEFAULT 'default',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id)
);

-- =====================
-- CARDS (단어/한자 마스터 데이터)
-- =====================
CREATE TABLE cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kanji TEXT NOT NULL,
  readings JSONB NOT NULL DEFAULT '[]',   -- ["くるま", "しゃ"]
  meanings JSONB NOT NULL DEFAULT '[]',   -- ["차", "수레"]
  jlpt_level TEXT NOT NULL CHECK (jlpt_level IN ('N1','N2','N3','N4','N5')),
  examples JSONB NOT NULL DEFAULT '[]',   -- [{"sentence":"...","translation":"..."}]
  similar_kanji_ids UUID[] NOT NULL DEFAULT '{}',
  radical TEXT,
  stroke_count INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_cards_jlpt_level ON cards(jlpt_level);

-- =====================
-- SIMILAR KANJI GROUPS (유사 한자 그룹)
-- =====================
CREATE TABLE similar_kanji_groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label TEXT NOT NULL,          -- 예: "土 vs 士"
  description TEXT,             -- 차이점 설명
  card_ids UUID[] NOT NULL DEFAULT '{}'
);

-- =====================
-- USER CARDS (SRS 학습 진도)
-- =====================
CREATE TABLE user_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  card_id UUID NOT NULL REFERENCES cards(id) ON DELETE CASCADE,
  interval INTEGER NOT NULL DEFAULT 1,        -- 다음 복습까지 일수
  ease_factor NUMERIC NOT NULL DEFAULT 2.5,   -- SM-2 난이도 계수
  repetitions INTEGER NOT NULL DEFAULT 0,     -- 총 복습 횟수
  next_review_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_reviewed_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','learning','review','mastered')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, card_id)
);

CREATE INDEX idx_user_cards_next_review ON user_cards(user_id, next_review_at);
CREATE INDEX idx_user_cards_status ON user_cards(user_id, status);

-- =====================
-- STUDY SESSIONS (학습 세션 로그)
-- =====================
CREATE TABLE study_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  cards_reviewed INTEGER NOT NULL DEFAULT 0,
  correct_count INTEGER NOT NULL DEFAULT 0,
  xp_earned INTEGER NOT NULL DEFAULT 0,
  coins_earned INTEGER NOT NULL DEFAULT 0,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  studied_at DATE NOT NULL DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_study_sessions_user_date ON study_sessions(user_id, studied_at);

-- =====================
-- ACHIEVEMENTS (업적)
-- =====================
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL,           -- 예: 'streak_7', 'cards_100', 'level_n4'
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, type)
);

-- =====================
-- STORE ITEMS (상점 아이템 마스터)
-- =====================
CREATE TABLE store_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL CHECK (category IN ('outfit','accessory','room_theme')),
  price_coins INTEGER NOT NULL,
  image_key TEXT NOT NULL,      -- CDN 이미지 키
  unlock_condition TEXT,        -- 특정 업적 조건 (NULL이면 바로 구매 가능)
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =====================
-- USER STORE ITEMS (보유 아이템)
-- =====================
CREATE TABLE user_store_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id UUID NOT NULL REFERENCES store_items(id) ON DELETE CASCADE,
  purchased_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, item_id)
);
