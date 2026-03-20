import { Controller, Get, Post, Param, UseGuards, Req } from '@nestjs/common';
import { StoreService } from './store.service';
import { SupabaseGuard } from '../common/guards/supabase.guard';

@Controller('store')
@UseGuards(SupabaseGuard)
export class StoreController {
  constructor(private readonly storeService: StoreService) {}

  @Get()
  getItems(@Req() req: any) {
    return this.storeService.getItems(req.user.id);
  }

  @Post(':id/buy')
  buyItem(@Req() req: any, @Param('id') itemId: string) {
    return this.storeService.buyItem(req.user.id, itemId);
  }
}
