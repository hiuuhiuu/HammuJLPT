export type HamsterStage = 0 | 1 | 2 | 3 | 4 | 5;
export type HamsterMood = 'happy' | 'sad' | 'sleepy' | 'excited' | 'hungry';
export declare const HAMSTER_STAGE_LABELS: Record<HamsterStage, string>;
export declare const HAMSTER_STAGE_XP_THRESHOLD: Record<HamsterStage, number>;
export interface Hamster {
    id: string;
    userId: string;
    stage: HamsterStage;
    mood: HamsterMood;
    lastFedAt: string | null;
    accessories: string[];
    roomTheme: string;
    createdAt: string;
}
