import type { HamsterStage, HamsterMood } from '@h-jlpt/shared';

export type { HamsterStage, HamsterMood };

export interface HamsterProps {
  stage?: HamsterStage;
  mood?:  HamsterMood;
  size?:  number;
}

// 성장 단계별 파라미터 (계란형 실루엣 기반, viewBox "0 0 100 115")
export interface StageParams {
  headR:   number;  // 머리 원 반지름 (머리+몸통이 같은 색으로 합쳐짐)
  bodyRx:  number;  // 몸통 가로 반경
  bodyRy:  number;  // 몸통 세로 반경
  bodyY:   number;  // 몸통 중심 Y
  earR:    number;  // 귀 외부 반지름
  earY:    number;  // 귀 중심 Y
  eyeR:    number;  // 눈 반지름
  eyeY:    number;  // 눈 중심 Y
  noseY:   number;  // 코 중심 Y
  mouthY:  number;  // 입 기준 Y
  bellyRx: number;  // 배 가로 반경
  bellyRy: number;  // 배 세로 반경
  bellyY:  number;  // 배 중심 Y
  feetY:   number;  // 발 중심 Y
  armX:    number;  // 팔 중심 X (좌우 대칭)
  armY:    number;  // 팔 중심 Y
  armRx:   number;  // 팔 가로 반경
  armRy:   number;  // 팔 세로 반경
}

export const STAGE_PARAMS: Record<HamsterStage, StageParams> = {
  0: { // 아기 — 머리 크고 몸통이 짧고 통통하게 시작 (치비)
    headR:   28, bodyRx: 24, bodyRy: 18, bodyY:  80,
    earR:    11, earY:   30,
    eyeR:   6.5, eyeY:   48, noseY:  58, mouthY: 63,
    bellyRx: 16, bellyRy: 14, bellyY: 86,
    feetY: 98,   armX: 22, armY: 76, armRx: 8, armRy:  9,
  },
  1: {
    headR:   29, bodyRx: 26, bodyRy: 20, bodyY:  82,
    earR:    12, earY:   29,
    eyeR:   6.5, eyeY:   48, noseY:  58, mouthY: 63,
    bellyRx: 18, bellyRy: 15, bellyY: 87,
    feetY: 100,  armX: 23, armY: 78, armRx: 8, armRy:  10,
  },
  2: {
    headR:   30, bodyRx: 29, bodyRy: 23, bodyY:  83,
    earR:    13, earY:   28,
    eyeR:   6.8, eyeY:   49, noseY:  59, mouthY: 64,
    bellyRx: 20, bellyRy: 17, bellyY: 89,
    feetY: 103,  armX: 25, armY: 80, armRx: 9, armRy:  11,
  },
  3: { // 청소년 — 귀여운 통통함
    headR:   31, bodyRx: 32, bodyRy: 26, bodyY:  85,
    earR:    13, earY:   27,
    eyeR:   7.0, eyeY:   50, noseY:  60, mouthY: 65,
    bellyRx: 22, bellyRy: 20, bellyY: 91,
    feetY: 106,  armX: 27, armY: 82, armRx: 9, armRy:  12,
  },
  4: {
    headR:   32, bodyRx: 35, bodyRy: 29, bodyY:  87,
    earR:    14, earY:   27,
    eyeR:   7.5, eyeY:   51, noseY:  61, mouthY: 66,
    bellyRx: 25, bellyRy: 22, bellyY: 93,
    feetY: 110,  armX: 29, armY: 84, armRx: 10, armRy: 13,
  },
  5: { // 마스터 — 완전히 둥글고 푸짐한 모습
    headR:   34, bodyRx: 38, bodyRy: 33, bodyY:  89,
    earR:    15, earY:   27,
    eyeR:   8.0, eyeY:   52, noseY:  62, mouthY: 68,
    bellyRx: 28, bellyRy: 25, bellyY: 96,
    feetY: 113,  armX: 31, armY: 86, armRx: 11, armRy: 14,
  },
};

// 기분별 입 경로
export function getMouthPath(mood: HamsterMood, cx: number, y: number): string {
  switch (mood) {
    case 'happy':
      return `M ${cx - 6} ${y} Q ${cx} ${y + 5} ${cx + 6} ${y}`;
    case 'sad':
      return `M ${cx - 6} ${y + 5} Q ${cx} ${y} ${cx + 6} ${y + 5}`;
    case 'sleepy':
      // 살짝 벌어진 입 — 코고는 듯한 느낌
      return `M ${cx - 3} ${y + 2} Q ${cx} ${y + 6} ${cx + 3} ${y + 2}`;
    case 'excited':
      return `M ${cx - 7} ${y} Q ${cx} ${y + 8} ${cx + 7} ${y}`;
    case 'hungry':
      return `M ${cx - 6} ${y} Q ${cx} ${y + 6} ${cx + 6} ${y}`;
    default:
      return `M ${cx - 5} ${y} Q ${cx} ${y + 4} ${cx + 5} ${y}`;
  }
}

// sleepy 여부
export function isSleepy(mood: HamsterMood): boolean {
  return mood === 'sleepy';
}
