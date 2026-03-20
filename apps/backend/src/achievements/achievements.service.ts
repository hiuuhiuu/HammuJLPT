import { Injectable, Inject } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE } from '../database/database.module';

const ACHIEVEMENT_META: Record<string, { title: string; description: string; emoji: string }> = {
  first_study:  { title: '첫 발걸음',       description: '처음으로 학습을 완료했어요!',       emoji: '🎉' },
  streak_3:     { title: '3일 연속',         description: '3일 연속 학습을 달성했어요!',       emoji: '🔥' },
  streak_7:     { title: '7일 연속',         description: '7일 연속 학습을 달성했어요!',       emoji: '🔥🔥' },
  streak_30:    { title: '30일 연속',        description: '30일 연속 학습을 달성했어요!',      emoji: '💎' },
  xp_100:       { title: 'XP 100 달성',     description: '총 100 XP를 획득했어요!',           emoji: '⭐' },
  xp_500:       { title: 'XP 500 달성',     description: '총 500 XP를 획득했어요!',           emoji: '🌟' },
  xp_1000:      { title: 'XP 1000 달성',    description: '총 1000 XP를 획득했어요!',          emoji: '🏆' },
};

@Injectable()
export class AchievementsService {
  constructor(@Inject(SUPABASE) private readonly supabase: SupabaseClient) {}

  async getMyAchievements(supabaseUid: string) {
    const { data: user } = await this.supabase
      .from('users')
      .select('id')
      .eq('supabase_uid', supabaseUid)
      .single();

    if (!user) return [];

    const { data: rows } = await this.supabase
      .from('achievements')
      .select('type, unlocked_at')
      .eq('user_id', user.id)
      .order('unlocked_at', { ascending: false });

    return (rows ?? []).map((r) => ({
      type: r.type,
      unlockedAt: r.unlocked_at,
      ...(ACHIEVEMENT_META[r.type] ?? { title: r.type, description: '', emoji: '🏅' }),
    }));
  }
}
