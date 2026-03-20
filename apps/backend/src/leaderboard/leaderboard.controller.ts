import { Controller, Get, Query, UseGuards, Req } from '@nestjs/common';
import { LeaderboardService } from './leaderboard.service';
import { SupabaseGuard } from '../common/guards/supabase.guard';

@Controller('leaderboard')
@UseGuards(SupabaseGuard)
export class LeaderboardController {
  constructor(private readonly leaderboardService: LeaderboardService) {}

  @Get()
  getWeekly(@Req() req: any, @Query('level') level?: string) {
    return this.leaderboardService.getWeeklyLeaderboard(req.user.id, level);
  }
}
