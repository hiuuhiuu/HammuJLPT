import { Controller, Get, Param, Query, UseGuards, Req } from '@nestjs/common';
import { CardsService } from './cards.service';
import { SupabaseGuard } from '../common/guards/supabase.guard';

@Controller('cards')
@UseGuards(SupabaseGuard)
export class CardsController {
  constructor(private readonly cardsService: CardsService) {}

  @Get('due')
  getDueCards(@Req() req: any, @Query('limit') limit?: string) {
    return this.cardsService.getDueCards(req.user.id, limit ? +limit : 20);
  }

  @Get('study-group')
  getStudyGroup(@Req() req: any, @Query('size') size?: string) {
    return this.cardsService.getStudyGroup(req.user.id, size ? +size : 50);
  }

  @Get('confusion-quiz')
  getConfusionQuiz(@Req() req: any, @Query('limit') limit?: string) {
    return this.cardsService.getConfusionQuiz(req.user.id, limit ? +limit : 10);
  }

  @Get()
  getCards(@Query('level') level?: string) {
    if (level) {
      return this.cardsService.getCardsByLevel(level as any);
    }
    // 기본적으로 모든 카드를 가져오거나 오류 처리 (여기서는 일단 400)
    return { error: 'Level is required' };
  }

  @Get(':id/similar')
  getSimilarKanji(@Param('id') id: string) {
    return this.cardsService.getSimilarKanji(id);
  }
}
