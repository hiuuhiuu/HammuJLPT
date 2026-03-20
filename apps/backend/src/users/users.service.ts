import { Injectable, Inject } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE } from '../database/database.module';

@Injectable()
export class UsersService {
  constructor(@Inject(SUPABASE) private readonly supabase: SupabaseClient) {}

  async findBySupabaseUid(supabaseUid: string) {
    const { data, error } = await this.supabase
      .from('users')
      .select('*')
      .eq('supabase_uid', supabaseUid)
      .maybeSingle();
    if (error) throw error;
    return data;
  }

  /**
   * 최초 로그인 시 users 행 생성 (이미 있으면 그대로 반환)
   */
  async initUser(
    supabaseUid: string,
    email: string,
    nickname: string,
    jlptLevel: string = 'N5',
  ) {
    const existing = await this.findBySupabaseUid(supabaseUid);
    if (existing) return existing;

    const { data, error } = await this.supabase
      .from('users')
      .insert({ supabase_uid: supabaseUid, email, nickname, jlpt_level: jlptLevel })
      .select()
      .single();
    if (error) throw error;

    // 기본 햄스터 생성
    await this.supabase
      .from('hamsters')
      .insert({ user_id: data.id });

    return data;
  }

  /**
   * 매일 출석 체크 — 당일 최초 호출 시 해씨 5개 지급
   * 반환: { attended: boolean; coinsAwarded: number; totalCoins: number }
   *   attended: true = 이미 오늘 출석함 (보상 없음)
   *   attended: false = 오늘 첫 출석 (보상 지급)
   */
  async checkAttendance(supabaseUid: string) {
    const { data: user, error } = await this.supabase
      .from('users')
      .select('id, coins, last_attendance_at')
      .eq('supabase_uid', supabaseUid)
      .single();
    if (error || !user) throw error ?? new Error('User not found');

    // 한국 시간(KST, UTC+9) 기준으로 오늘 날짜 비교
    const nowKst = new Date(Date.now() + 9 * 60 * 60 * 1000);
    const todayKst = nowKst.toISOString().slice(0, 10); // 'YYYY-MM-DD'

    if (user.last_attendance_at) {
      const lastKst = new Date(new Date(user.last_attendance_at).getTime() + 9 * 60 * 60 * 1000);
      const lastDateKst = lastKst.toISOString().slice(0, 10);
      if (lastDateKst === todayKst) {
        return { attended: true, coinsAwarded: 0, totalCoins: user.coins };
      }
    }

    const REWARD = 5;
    const newCoins = user.coins + REWARD;
    const { error: updateErr } = await this.supabase
      .from('users')
      .update({ coins: newCoins, last_attendance_at: new Date().toISOString() })
      .eq('id', user.id);
    if (updateErr) throw updateErr;

    return { attended: false, coinsAwarded: REWARD, totalCoins: newCoins };
  }

  /**
   * 사용자 정보 업데이트 (닉네임, JLPT 급수)
   */
  async updateUser(
    supabaseUid: string,
    updates: { nickname?: string; jlptLevel?: string },
  ) {
    const { data, error } = await this.supabase
      .from('users')
      .update({
        nickname: updates.nickname,
        jlpt_level: updates.jlptLevel,
      })
      .eq('supabase_uid', supabaseUid)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
}
