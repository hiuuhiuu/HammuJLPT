import { Injectable, Inject } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE } from '../database/database.module';

@Injectable()
export class LeaderboardService {
  constructor(@Inject(SUPABASE) private readonly supabase: SupabaseClient) {}

  async getWeeklyLeaderboard(supabaseUid: string, level?: string) {
    // 이번 주 월요일 계산
    const now = new Date();
    const day = now.getDay(); // 0=일, 1=월...
    const diffToMonday = day === 0 ? -6 : 1 - day;
    const monday = new Date(now);
    monday.setDate(now.getDate() + diffToMonday);
    monday.setHours(0, 0, 0, 0);
    const weekStart = monday.toISOString().split('T')[0];

    // 내 user.id 조회
    const { data: me } = await this.supabase
      .from('users')
      .select('id, nickname, jlpt_level')
      .eq('supabase_uid', supabaseUid)
      .single();

    // 이번 주 study_sessions 합산
    let query = this.supabase
      .from('study_sessions')
      .select('user_id, xp_earned')
      .gte('studied_at', weekStart);

    const { data: sessions } = await query;

    if (!sessions || sessions.length === 0) {
      return { entries: [], myRank: null };
    }

    // user_id별 xp 합산
    const xpMap = new Map<string, number>();
    for (const s of sessions) {
      xpMap.set(s.user_id, (xpMap.get(s.user_id) ?? 0) + s.xp_earned);
    }

    // 유저 정보 조회
    const userIds = [...xpMap.keys()];
    let userQuery = this.supabase
      .from('users')
      .select('id, nickname, jlpt_level, streak_days')
      .in('id', userIds);

    if (level && level !== 'all') {
      userQuery = userQuery.eq('jlpt_level', level);
    }

    const { data: users } = await userQuery;
    if (!users) return { entries: [], myRank: null };

    const entries = users
      .map((u) => ({
        userId: u.id,
        nickname: u.nickname,
        jlptLevel: u.jlpt_level,
        weeklyXp: xpMap.get(u.id) ?? 0,
        streakDays: u.streak_days,
        isMe: u.id === me?.id,
      }))
      .sort((a, b) => b.weeklyXp - a.weeklyXp)
      .map((e, i) => ({ ...e, rank: i + 1 }));

    const myEntry = entries.find((e) => e.isMe);
    const myRank = myEntry?.rank ?? null;

    return { entries, myRank };
  }
}
