import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE } from '../database/database.module';
import type { ReviewRating } from '@h-jlpt/shared';

const XP_MAP: Record<ReviewRating, number> = {
  again: 0,
  hard: 5,
  good: 10,
  easy: 15,
};

@Injectable()
export class StudyService {
  constructor(@Inject(SUPABASE) private readonly supabase: SupabaseClient) {}

  /**
   * SM-2 알고리즘
   * again(0) / hard(1) / good(2) / easy(3)
   */
  calculateNextReview(
    currentInterval: number,
    currentEaseFactor: number,
    repetitions: number,
    rating: ReviewRating,
  ) {
    const RATING_MAP: Record<ReviewRating, number> = {
      again: 0,
      hard: 1,
      good: 2,
      easy: 3,
    };
    const q = RATING_MAP[rating];

    let newEaseFactor =
      currentEaseFactor + (0.1 - (3 - q) * (0.08 + (3 - q) * 0.02));
    newEaseFactor = Math.max(1.3, newEaseFactor);

    let newInterval: number;
    let newRepetitions: number;

    if (q < 2) {
      newInterval = 1;
      newRepetitions = 0;
    } else if (repetitions === 0) {
      newInterval = 1;
      newRepetitions = 1;
    } else if (repetitions === 1) {
      newInterval = 6;
      newRepetitions = 2;
    } else {
      newInterval = Math.round(currentInterval * newEaseFactor);
      newRepetitions = repetitions + 1;
    }

    if (q === 3) newInterval = Math.round(newInterval * 1.3);

    const nextReviewAt = new Date();
    nextReviewAt.setDate(nextReviewAt.getDate() + newInterval);

    return { newInterval, newEaseFactor, newRepetitions, nextReviewAt };
  }

  private async checkAndAwardAchievements(
    userId: string,
    xp: number,
    streak: number,
  ): Promise<string[]> {
    const candidates = [
      { type: 'first_study', ok: true },
      { type: 'streak_3', ok: streak >= 3 },
      { type: 'streak_7', ok: streak >= 7 },
      { type: 'streak_30', ok: streak >= 30 },
      { type: 'xp_100', ok: xp >= 100 },
      { type: 'xp_500', ok: xp >= 500 },
      { type: 'xp_1000', ok: xp >= 1000 },
    ];
    const earned = candidates.filter((c) => c.ok).map((c) => c.type);
    const { data: existing } = await this.supabase
      .from('achievements')
      .select('type')
      .eq('user_id', userId);
    const existingSet = new Set((existing ?? []).map((e: any) => e.type));
    const newOnes = earned.filter((t) => !existingSet.has(t));
    if (newOnes.length > 0) {
      await this.supabase
        .from('achievements')
        .insert(newOnes.map((type) => ({ user_id: userId, type })));
    }
    return newOnes;
  }

  async getTodayStats(supabaseUid: string) {
    const { data: user } = await this.supabase
      .from('users')
      .select('id, jlpt_level, streak_days')
      .eq('supabase_uid', supabaseUid)
      .single();
    if (!user) return { dueCards: 0, newCards: 0, completedToday: 0, streak: 0 };

    const today = new Date().toISOString().split('T')[0];

    // 오늘 완료 카드 수
    const { data: session } = await this.supabase
      .from('study_sessions')
      .select('cards_reviewed')
      .eq('user_id', user.id)
      .eq('studied_at', today)
      .maybeSingle();
    const completedToday = session?.cards_reviewed ?? 0;

    // 복습 대기 카드 (next_review_at <= 오늘)
    const { count: dueCards } = await this.supabase
      .from('user_cards')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .lte('next_review_at', new Date().toISOString())
      .neq('status', 'mastered');

    // 새 카드 수 (user_cards에 없는 카드 = level 기준)
    const { count: totalCards } = await this.supabase
      .from('cards')
      .select('id', { count: 'exact', head: true })
      .eq('cert_level', user.jlpt_level)
      .eq('cert_type', 'JLPT');

    const { count: learnedCards } = await this.supabase
      .from('user_cards')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id);

    const newCards = Math.max(0, Math.min(10, (totalCards ?? 0) - (learnedCards ?? 0)));

    return {
      dueCards: dueCards ?? 0,
      newCards,
      completedToday,
      streak: user.streak_days,
    };
  }

  async submitReview(
    supabaseUid: string,
    cardId: string,
    rating: ReviewRating,
  ) {
    // 1. 유저 조회
    const { data: user } = await this.supabase
      .from('users')
      .select('id, xp, coins, streak_days, last_studied_at')
      .eq('supabase_uid', supabaseUid)
      .single();
    if (!user) throw new NotFoundException('User not found');

    // 2. 기존 user_card 조회
    const { data: userCard } = await this.supabase
      .from('user_cards')
      .select('*')
      .eq('user_id', user.id)
      .eq('card_id', cardId)
      .maybeSingle();

    const currentInterval = userCard?.interval ?? 1;
    const currentEaseFactor = userCard?.ease_factor ?? 2.5;
    const currentRepetitions = userCard?.repetitions ?? 0;

    // 3. SM-2 계산
    const { newInterval, newEaseFactor, newRepetitions, nextReviewAt } =
      this.calculateNextReview(
        currentInterval,
        currentEaseFactor,
        currentRepetitions,
        rating,
      );

    // 4. 상태 결정
    const status =
      newRepetitions >= 8
        ? 'mastered'
        : newRepetitions >= 3
          ? 'review'
          : 'learning';

    // 5. user_cards upsert
    await this.supabase.from('user_cards').upsert(
      {
        user_id: user.id,
        card_id: cardId,
        interval: newInterval,
        ease_factor: newEaseFactor,
        repetitions: newRepetitions,
        next_review_at: nextReviewAt.toISOString(),
        last_reviewed_at: new Date().toISOString(),
        status,
      },
      { onConflict: 'user_id,card_id' },
    );

    // 6. 스트릭 계산
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    let newStreak = 1;
    if (user.last_studied_at) {
      const lastDate = new Date(user.last_studied_at);
      const lastStr = lastDate.toISOString().split('T')[0];
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      if (lastStr === todayStr) {
        newStreak = user.streak_days; // 오늘 이미 학습
      } else if (lastStr === yesterdayStr) {
        newStreak = user.streak_days + 1; // 연속
      } else {
        newStreak = 1; // 스트릭 끊김
      }
    }

    // 7. XP / 코인 지급
    const xpEarned = XP_MAP[rating];
    const coinsEarned = rating !== 'again' ? 1 : 0;

    await this.supabase
      .from('users')
      .update({
        xp: user.xp + xpEarned,
        coins: user.coins + coinsEarned,
        streak_days: newStreak,
        last_studied_at: now.toISOString(),
      })
      .eq('id', user.id);

    // 8. 오늘 study_sessions 기록 (upsert)
    const today = todayStr;
    const { data: session } = await this.supabase
      .from('study_sessions')
      .select('id, cards_reviewed, correct_count, xp_earned, coins_earned')
      .eq('user_id', user.id)
      .eq('studied_at', today)
      .maybeSingle();

    if (session) {
      await this.supabase
        .from('study_sessions')
        .update({
          cards_reviewed: session.cards_reviewed + 1,
          correct_count:
            session.correct_count + (rating !== 'again' ? 1 : 0),
          xp_earned: session.xp_earned + xpEarned,
          coins_earned: session.coins_earned + coinsEarned,
        })
        .eq('id', session.id);
    } else {
      await this.supabase.from('study_sessions').insert({
        user_id: user.id,
        cards_reviewed: 1,
        correct_count: rating !== 'again' ? 1 : 0,
        xp_earned: xpEarned,
        coins_earned: coinsEarned,
        studied_at: today,
      });
    }

    // 9. 업적 체크
    const newAchievements = await this.checkAndAwardAchievements(
      user.id,
      user.xp + xpEarned,
      newStreak,
    );

    return { xpEarned, coinsEarned, nextReviewAt, status, newAchievements };
  }
}
