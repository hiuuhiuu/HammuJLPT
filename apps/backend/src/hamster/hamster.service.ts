import { Injectable, Inject, BadRequestException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE } from '../database/database.module';
import type { HamsterStage, HamsterMood } from '@h-jlpt/shared';

export type HamsterType = 'golden' | 'panda' | 'dwarf' | 'cream' | 'robo';
const VALID_TYPES: HamsterType[] = ['golden', 'panda', 'dwarf', 'cream', 'robo'];

const HAMSTER_STAGE_XP_THRESHOLD: Record<number, number> = {
  0: 0,
  1: 100,
  2: 500,
  3: 1500,
  4: 4000,
  5: 10000,
};

@Injectable()
export class HamsterService {
  constructor(@Inject(SUPABASE) private readonly supabase: SupabaseClient) {}

  resolveStage(xp: number): HamsterStage {
    const stages = [5, 4, 3, 2, 1, 0] as HamsterStage[];
    for (const stage of stages) {
      if (xp >= HAMSTER_STAGE_XP_THRESHOLD[stage]) return stage;
    }
    return 0;
  }

  resolveMood(lastFedAt: string | null, streakDays: number): HamsterMood {
    if (!lastFedAt) return 'hungry';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const fedDate = new Date(lastFedAt);
    fedDate.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((today.getTime() - fedDate.getTime()) / 86400000);

    if (diffDays === 0) return streakDays >= 7 ? 'excited' : 'happy';
    if (diffDays >= 2) return 'sad';
    return 'hungry';
  }

  private async getUserRow(supabaseUid: string) {
    const { data } = await this.supabase
      .from('users')
      .select('id, xp, coins, streak_days')
      .eq('supabase_uid', supabaseUid)
      .single();
    return data;
  }

  async getHamster(supabaseUid: string) {
    const user = await this.getUserRow(supabaseUid);
    if (!user) return null;

    const { data: hamster } = await this.supabase
      .from('hamsters')
      .select('*')
      .eq('user_id', user.id)
      .single();
    if (!hamster) return null;

    const stage = this.resolveStage(user.xp);
    const mood = this.resolveMood(hamster.last_fed_at, user.streak_days);
    const nextStage = Math.min(stage + 1, 5) as HamsterStage;

    return {
      id: hamster.id,
      stage,
      mood,
      hamsterType: (hamster.hamster_type ?? 'golden') as HamsterType,
      name: hamster.name ?? null,
      lastFedAt: hamster.last_fed_at,
      accessories: hamster.accessories ?? [],
      roomTheme: hamster.room_theme ?? 'default',
      user: { xp: user.xp, coins: user.coins, streakDays: user.streak_days },
      currentStageXp: HAMSTER_STAGE_XP_THRESHOLD[stage],
      nextStageXp: HAMSTER_STAGE_XP_THRESHOLD[nextStage],
    };
  }

  async feed(supabaseUid: string) {
    const user = await this.getUserRow(supabaseUid);
    if (!user) throw new BadRequestException('User not found');

    const { data: hamster } = await this.supabase
      .from('hamsters')
      .select('id, last_fed_at')
      .eq('user_id', user.id)
      .single();
    if (!hamster) throw new BadRequestException('Hamster not found');

    if (hamster.last_fed_at) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const fedDate = new Date(hamster.last_fed_at);
      fedDate.setHours(0, 0, 0, 0);
      if (fedDate.getTime() === today.getTime()) {
        throw new BadRequestException('Already fed today');
      }
    }

    const mood: HamsterMood = user.streak_days >= 7 ? 'excited' : 'happy';
    await this.supabase
      .from('hamsters')
      .update({ last_fed_at: new Date().toISOString(), mood })
      .eq('user_id', user.id);

    return { success: true, mood };
  }

  async selectType(supabaseUid: string, hamsterType: HamsterType) {
    if (!VALID_TYPES.includes(hamsterType)) {
      throw new BadRequestException('Invalid hamster type');
    }
    const user = await this.getUserRow(supabaseUid);
    if (!user) throw new BadRequestException('User not found');

    await this.supabase
      .from('hamsters')
      .update({ hamster_type: hamsterType })
      .eq('user_id', user.id);

    return { success: true, hamsterType };
  }

  async updateName(supabaseUid: string, name: string) {
    const trimmed = (name ?? '').trim().slice(0, 10);
    if (!trimmed) throw new BadRequestException('Name cannot be empty');

    const user = await this.getUserRow(supabaseUid);
    if (!user) throw new BadRequestException('User not found');

    const { error } = await this.supabase
      .from('hamsters')
      .update({ name: trimmed })
      .eq('user_id', user.id);

    if (error) throw new BadRequestException(error.message);

    return { success: true, name: trimmed };
  }
}
