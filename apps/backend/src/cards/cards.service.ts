import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE } from '../database/database.module';
import type { JlptLevel } from '@h-jlpt/shared';

@Injectable()
export class CardsService {
  constructor(@Inject(SUPABASE) private readonly supabase: SupabaseClient) {}

  private async getUserRow(supabaseUid: string) {
    const { data, error } = await this.supabase
      .from('users')
      .select('id, jlpt_level')
      .eq('supabase_uid', supabaseUid)
      .single();
    if (error || !data) throw new NotFoundException('User not found');
    return data;
  }

  async getDueCards(supabaseUid: string, limit = 20) {
    const user = await this.getUserRow(supabaseUid);

    // 1. 복습 예정 카드
    const { data: reviewCards } = await this.supabase
      .from('user_cards')
      .select('*, cards(*)')
      .eq('user_id', user.id)
      .lte('next_review_at', new Date().toISOString())
      .neq('status', 'mastered')
      .order('next_review_at', { ascending: true })
      .limit(limit);

    const reviewCount = reviewCards?.length ?? 0;
    const newCardLimit = limit - reviewCount;

    const reviewResult = (reviewCards ?? []).map((uc) => {
      const { cards, ...userCard } = uc;
      return { card: cards, userCard, isNew: false };
    });

    if (newCardLimit <= 0) return reviewResult;

    // 2. 아직 학습하지 않은 새 카드
    const { data: existingUserCards } = await this.supabase
      .from('user_cards')
      .select('card_id')
      .eq('user_id', user.id);

    const existingIds = existingUserCards?.map((uc) => uc.card_id) ?? [];

    let query = this.supabase
      .from('cards')
      .select('*')
      .eq('cert_level', user.jlpt_level)
      .eq('cert_type', 'JLPT')
      .limit(newCardLimit);

    if (existingIds.length > 0) {
      query = query.not('id', 'in', `(${existingIds.join(',')})`);
    }

    const { data: newCardsData } = await query;
    const newCards = (newCardsData ?? []).map((card) => ({
      card,
      userCard: null,
      isNew: true,
    }));

    return [...reviewResult, ...newCards];
  }

  async getCardsByLevel(level: JlptLevel) {
    const { data, error } = await this.supabase
      .from('cards')
      .select('*')
      .eq('cert_level', level)
      .eq('cert_type', 'JLPT')
      .order('word');
    if (error) throw error;
    return data ?? [];
  }

  async getSimilarKanji(cardId: string) {
    const { data: groups } = await this.supabase
      .from('similar_kanji_groups')
      .select('*')
      .contains('card_ids', [cardId]);

    if (!groups?.length) return [];

    const allCardIds = [
      ...new Set((groups as any[]).flatMap((g) => g.card_ids as string[])),
    ].filter((id) => id !== cardId);

    if (allCardIds.length === 0) return [];

    const { data: cards } = await this.supabase
      .from('cards')
      .select('id, word, readings, meanings')
      .in('id', allCardIds);

    return (cards ?? []).map((c) => ({
      ...c,
      groupDescription: groups.find((g) =>
        (g.card_ids as string[]).includes(c.id),
      )?.description,
    }));
  }

  async getStudyGroup(supabaseUid: string, groupSize = 50) {
    const user = await this.getUserRow(supabaseUid);

    // 카드 전체를 한 번에 조회 후 JS 셔플 (ID 조회 → 상세 조회 2-step 제거)
    const { data: cards } = await this.supabase
      .from('cards')
      .select('*')
      .eq('cert_level', user.jlpt_level)
      .eq('cert_type', 'JLPT');

    if (!cards?.length) return [];

    const shuffled = [...cards].sort(() => Math.random() - 0.5).slice(0, groupSize);
    return shuffled.map((card) => ({ card, userCard: null, isNew: false }));
  }

  async getConfusionQuiz(supabaseUid: string, limit = 10) {
    const user = await this.getUserRow(supabaseUid);

    // 유사 한자 그룹 + 해당 레벨 카드 한 번에 조회
    const [{ data: groups }, { data: allCards }] = await Promise.all([
      this.supabase.from('similar_kanji_groups').select('*'),
      this.supabase
        .from('cards')
        .select('id, word, meanings, readings')
        .eq('cert_level', user.jlpt_level)
        .eq('cert_type', 'JLPT'),
    ]);

    if (!groups?.length || !allCards?.length) return [];

    const cardMap = new Map(allCards.map((c) => [c.id, c]));
    const questions: Array<{
      id: string;
      word: string;
      choices: string[];
      correctIndex: number;
      hint: { similar: string[]; description: string };
    }> = [];

    for (const group of groups) {
      const groupCards = (group.card_ids as string[])
        .map((id) => cardMap.get(id))
        .filter(Boolean) as typeof allCards;

      if (groupCards.length < 2) continue;

      for (const target of groupCards) {
        const correct = (target.meanings as string[])[0];
        if (!correct) continue;

        const distractorMeanings = groupCards
          .filter((c) => c.id !== target.id)
          .map((c) => (c.meanings as string[])[0])
          .filter(Boolean);

        const choiceSet = new Set([correct, ...distractorMeanings]);

        // 4개가 안 되면 같은 레벨 랜덤 카드로 채우기
        if (choiceSet.size < 4) {
          const groupIds = new Set(group.card_ids as string[]);
          for (const card of allCards) {
            if (choiceSet.size >= 4) break;
            if (groupIds.has(card.id)) continue;
            const m = (card.meanings as string[])[0];
            if (m && m !== correct) choiceSet.add(m);
          }
        }

        const choices = [...choiceSet]
          .slice(0, 4)
          .sort(() => Math.random() - 0.5);
        const correctIndex = choices.indexOf(correct);
        if (correctIndex === -1) continue;

        questions.push({
          id: target.id,
          word: target.word,
          choices,
          correctIndex,
          hint: {
            similar: groupCards
              .filter((c) => c.id !== target.id)
              .map((c) => c.word),
            description: group.description ?? '',
          },
        });

        if (questions.length >= limit * 2) break;
      }
      if (questions.length >= limit * 2) break;
    }

    return questions.sort(() => Math.random() - 0.5).slice(0, limit);
  }
}
