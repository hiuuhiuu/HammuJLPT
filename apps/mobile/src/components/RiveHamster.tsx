/**
 * RiveHamster — Rive 기반 햄스터 캐릭터 컴포넌트
 *
 * 사용 준비 완료 상태. assets/rive/hamster_{type}.riv 파일을 넣으면 활성화됩니다.
 *
 * [Rive 제작 규칙]
 * - State Machine 이름: "HamsterController"
 * - Number Input 이름: "moodIndex"
 *     0=happy, 1=excited, 2=hungry, 3=sad, 4=sleepy
 *
 * [주의] 네이티브 빌드(EAS Build / 로컬 빌드)에서만 동작합니다.
 * Expo Go / 웹 프리뷰는 미지원 → HamsterCharacter(SVG) 폴백 사용
 */
import { useEffect, useCallback } from 'react';
import { View, Platform } from 'react-native';
import type { HamsterType } from './HamsterCharacter';
import type { HamsterMood } from '@h-jlpt/shared';

const MOOD_INDEX: Record<HamsterMood, number> = {
  happy:   0,
  excited: 1,
  hungry:  2,
  sad:     3,
  sleepy:  4,
};

const STATE_MACHINE = 'HamsterController';
const INPUT_MOOD    = 'moodIndex';

/* .riv 파일이 준비되면 require로 교체하세요 */
const RIV_SOURCES: Record<HamsterType, any> = {
  golden: null, // require('../../assets/rive/hamster_golden.riv'),
  panda:  null, // require('../../assets/rive/hamster_panda.riv'),
  dwarf:  null, // require('../../assets/rive/hamster_dwarf.riv'),
  cream:  null, // require('../../assets/rive/hamster_cream.riv'),
  robo:   null, // require('../../assets/rive/hamster_robo.riv'),
};

interface Props {
  type:  HamsterType;
  mood:  HamsterMood;
  size?: number;
}

/* ──────────────────────────────────────────────────────────────────
   .riv 파일이 준비되면 아래 주석을 해제하고 실제 컴포넌트로 교체하세요.
   현재는 빌드 오류 방지를 위해 빈 컴포넌트로 유지합니다.
────────────────────────────────────────────────────────────────── */
export default function RiveHamster({ type, mood, size = 150 }: Props) {
  // TODO: .riv 파일 준비 후 아래 코드로 교체
  //
  // import { RiveView, useRiveFile } from '@rive-app/react-native';
  //
  // const { riveFile } = useRiveFile({ source: RIV_SOURCES[type] });
  //
  // return (
  //   <View style={{ width: size, height: size }}>
  //     <RiveView
  //       riveFile={riveFile}
  //       stateMachineName={STATE_MACHINE}
  //       style={{ width: size, height: size }}
  //       onStateChanged={(stateMachineName, stateName) => {}}
  //     />
  //   </View>
  // );

  return <View style={{ width: size, height: size }} />;
}
