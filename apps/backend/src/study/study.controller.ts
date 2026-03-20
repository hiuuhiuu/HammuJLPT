import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { StudyService } from './study.service';
import { SupabaseGuard } from '../common/guards/supabase.guard';
import type { ReviewRating } from '@h-jlpt/shared';

@Controller('study')
@UseGuards(SupabaseGuard)
export class StudyController {
  constructor(private readonly studyService: StudyService) {}

  @Get('today')
  getTodayStats(@Req() req: any) {
    return this.studyService.getTodayStats(req.user.id);
  }

  @Post('review')
  submitReview(
    @Req() req: any,
    @Body('cardId') cardId: string,
    @Body('rating') rating: ReviewRating,
  ) {
    return this.studyService.submitReview(req.user.id, cardId, rating);
  }
}
