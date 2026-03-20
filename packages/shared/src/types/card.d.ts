import { JlptLevel } from './user';
export interface CardExample {
    sentence: string;
    translation: string;
}
export interface Card {
    id: string;
    kanji: string;
    readings: string[];
    meanings: string[];
    jlptLevel: JlptLevel;
    examples: CardExample[];
    similarKanjiIds: string[];
    radical: string | null;
    strokeCount: number | null;
    createdAt: string;
}
export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';
export type UserCardStatus = 'new' | 'learning' | 'review' | 'mastered';
export interface UserCard {
    id: string;
    userId: string;
    cardId: string;
    interval: number;
    easeFactor: number;
    repetitions: number;
    nextReviewAt: string;
    lastReviewedAt: string | null;
    status: UserCardStatus;
    createdAt: string;
}
export interface UserCardWithCard extends UserCard {
    card: Card;
}
