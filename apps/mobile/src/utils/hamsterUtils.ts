
export type HamsterMood = 'happy' | 'sad' | 'sleepy' | 'excited' | 'hungry';

/**
 * 22:00 ~ 07:00 사이면 'sleepy' 모드 강제 적용
 */
export function getDisplayMood(mood: HamsterMood, currentHour?: number): HamsterMood {
  const hour = currentHour ?? new Date().getHours();
  if (hour >= 22 || hour < 7) return 'sleepy';
  return mood;
}

/**
 * 오늘 이미 먹이를 줬는지 확인
 */
export function isFedToday(lastFedAt: string | null): boolean {
  if (!lastFedAt) return false;
  const today = new Date(); 
  today.setHours(0, 0, 0, 0);
  
  const fed = new Date(lastFedAt); 
  fed.setHours(0, 0, 0, 0);
  
  return fed.getTime() === today.getTime();
}
