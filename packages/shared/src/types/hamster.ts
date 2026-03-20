export type HamsterStage = 0 | 1 | 2 | 3 | 4 | 5;
// 0:알 1:아기 2:어린이 3:청소년 4:성체 5:시니어

export type HamsterMood = 'happy' | 'sad' | 'sleepy' | 'excited' | 'hungry';

export const HAMSTER_STAGE_LABELS: Record<HamsterStage, string> = {
  0: '알',
  1: '아기',
  2: '어린이',
  3: '청소년',
  4: '성체',
  5: '시니어',
};

export const HAMSTER_STAGE_XP_THRESHOLD: Record<HamsterStage, number> = {
  0: 0,
  1: 100,
  2: 500,
  3: 1500,
  4: 4000,
  5: 10000,
};

export interface Hamster {
  id: string;
  userId: string;
  stage: HamsterStage;
  mood: HamsterMood;
  lastFedAt: string | null;
  accessories: string[];
  roomTheme: string;
  createdAt: string;
}
