export type JlptLevel = 'N1' | 'N2' | 'N3' | 'N4' | 'N5';
export interface User {
    id: string;
    supabaseUid: string;
    nickname: string;
    email: string;
    jlptLevel: JlptLevel;
    xp: number;
    coins: number;
    streakDays: number;
    lastStudiedAt: string | null;
    createdAt: string;
}
