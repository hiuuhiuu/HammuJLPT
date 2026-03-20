import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { AchievementsService } from './achievements.service';
import { SupabaseGuard } from '../common/guards/supabase.guard';

@Controller('achievements')
@UseGuards(SupabaseGuard)
export class AchievementsController {
  constructor(private readonly achievementsService: AchievementsService) {}

  @Get('me')
  getMyAchievements(@Req() req: any) {
    return this.achievementsService.getMyAchievements(req.user.id);
  }
}
