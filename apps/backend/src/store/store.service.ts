import { Injectable, Inject, BadRequestException, NotFoundException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE } from '../database/database.module';

@Injectable()
export class StoreService {
  constructor(@Inject(SUPABASE) private readonly supabase: SupabaseClient) {}

  private async getUserRow(supabaseUid: string) {
    const { data } = await this.supabase
      .from('users')
      .select('id, coins')
      .eq('supabase_uid', supabaseUid)
      .single();
    return data;
  }

  async getItems(supabaseUid: string) {
    const user = await this.getUserRow(supabaseUid);
    if (!user) return { coins: 0, items: [] };

    const [{ data: items }, { data: owned }] = await Promise.all([
      this.supabase.from('store_items').select('*').order('price_coins'),
      this.supabase.from('user_store_items').select('item_id').eq('user_id', user.id),
    ]);

    const ownedSet = new Set((owned ?? []).map((o: any) => o.item_id));
    return {
      coins: user.coins,
      items: (items ?? []).map((item: any) => ({ ...item, owned: ownedSet.has(item.id) })),
    };
  }

  async buyItem(supabaseUid: string, itemId: string) {
    const user = await this.getUserRow(supabaseUid);
    if (!user) throw new BadRequestException('User not found');

    const { data: item } = await this.supabase
      .from('store_items')
      .select('*')
      .eq('id', itemId)
      .single();
    if (!item) throw new NotFoundException('Item not found');
    if (user.coins < item.price_coins) throw new BadRequestException('Not enough coins');

    const { data: existing } = await this.supabase
      .from('user_store_items')
      .select('id')
      .eq('user_id', user.id)
      .eq('item_id', itemId)
      .single();
    if (existing) throw new BadRequestException('Already owned');

    await Promise.all([
      this.supabase.from('users').update({ coins: user.coins - item.price_coins }).eq('id', user.id),
      this.supabase.from('user_store_items').insert({ user_id: user.id, item_id: itemId }),
    ]);

    return { success: true, remainingCoins: user.coins - item.price_coins };
  }
}
