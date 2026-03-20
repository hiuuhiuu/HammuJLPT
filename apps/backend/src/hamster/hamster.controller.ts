import { Controller, Get, Post, Patch, Body, UseGuards, Req } from '@nestjs/common';
import { HamsterService, HamsterType } from './hamster.service';
import { SupabaseGuard } from '../common/guards/supabase.guard';

@Controller('hamster')
@UseGuards(SupabaseGuard)
export class HamsterController {
  constructor(private readonly hamsterService: HamsterService) {}

  @Get()
  getHamster(@Req() req: any) {
    return this.hamsterService.getHamster(req.user.id);
  }

  @Post('feed')
  feed(@Req() req: any) {
    return this.hamsterService.feed(req.user.id);
  }

  @Patch('type')
  selectType(@Req() req: any, @Body('hamsterType') hamsterType: HamsterType) {
    return this.hamsterService.selectType(req.user.id, hamsterType);
  }

  @Patch('name')
  updateName(@Req() req: any, @Body('name') name: string) {
    return this.hamsterService.updateName(req.user.id, name);
  }
}
