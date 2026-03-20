export interface StudySession {
    id: string;
    userId: string;
    cardsReviewed: number;
    correctCount: number;
    xpEarned: number;
    coinsEarned: number;
    durationSeconds: number;
    studiedAt: string;
    createdAt: string;
}
