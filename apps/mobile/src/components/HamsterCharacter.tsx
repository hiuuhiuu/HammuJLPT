import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, View, Text, StyleSheet } from 'react-native';
import type { HamsterStage, HamsterMood } from '@h-jlpt/shared';
import { GoldenHamster } from './hamsters/GoldenHamster';
import { PandaHamster } from './hamsters/PandaHamster';
import { DwarfHamster } from './hamsters/DwarfHamster';
import { CreamHamster } from './hamsters/CreamHamster';
import { RoboHamster } from './hamsters/RoboHamster';

/* 웹에서는 useNativeDriver 미지원 → false로 폴백 */
const USE_NATIVE = Platform.OS !== 'web';

export type HamsterType = 'golden' | 'panda' | 'dwarf' | 'cream' | 'robo';

const TYPE_MAP: Record<HamsterType, React.ComponentType<any>> = {
  golden: GoldenHamster,
  panda:  PandaHamster,
  dwarf:  DwarfHamster,
  cream:  CreamHamster,
  robo:   RoboHamster,
};

/* 기분별 애니메이션 파라미터 */
const ANIM_PARAMS: Record<HamsterMood, {
  bounceDuration: number;   // 상하 1사이클 (ms)
  bounceHeight:   number;   // 최대 이동 거리 (px)
  scaleDelta:     number;   // 숨쉬기 scale 변화량
  wobble:         boolean;  // 좌우 흔들기 (excited 전용)
}> = {
  happy:   { bounceDuration: 1400, bounceHeight: 5,  scaleDelta: 0.018, wobble: false },
  excited: { bounceDuration:  700, bounceHeight: 9,  scaleDelta: 0.030, wobble: true  },
  sleepy:  { bounceDuration: 2800, bounceHeight: 2,  scaleDelta: 0.008, wobble: false },
  sad:     { bounceDuration: 2000, bounceHeight: 3,  scaleDelta: 0.010, wobble: false },
  hungry:  { bounceDuration: 1600, bounceHeight: 5,  scaleDelta: 0.018, wobble: false },
};

/* ── Zzz 버블 오버레이 ──────────────────────────────────────────── */
interface ZzzBubbleProps { label: string; fontSize: number; delay: number; right: number; top: number; }

function ZzzBubble({ label, fontSize, delay, right, top }: ZzzBubbleProps) {
  const anim = useRef(new Animated.Value(0)).current; // 0=시작, 1=끝

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(anim, {
          toValue: 1,
          duration: 1600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: 0,
          useNativeDriver: USE_NATIVE,
        }),
      ]),
    );
    loop.start();
    return () => { loop.stop(); anim.setValue(0); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [0, -36] });
  const opacity    = anim.interpolate({ inputRange: [0, 0.3, 0.8, 1], outputRange: [0, 1, 0.8, 0] });

  return (
    <Animated.Text
      style={[
        zzzStyles.bubble,
        { fontSize, right, top, transform: [{ translateY }], opacity },
      ]}
    >
      {label}
    </Animated.Text>
  );
}

const zzzStyles = StyleSheet.create({
  bubble: {
    position: 'absolute',
    fontWeight: 'bold',
    color: '#7B8FCC',
    textShadowColor: 'rgba(123,143,204,0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});

function ZzzOverlay({ size }: { size: number }) {
  const base = size * 0.08;
  return (
    <>
      <ZzzBubble label="z" fontSize={base * 1.0} delay={0}    right={size * 0.05} top={size * 0.08} />
      <ZzzBubble label="z" fontSize={base * 1.3} delay={600}  right={size * 0.12} top={size * 0.0}  />
      <ZzzBubble label="Z" fontSize={base * 1.7} delay={1200} right={size * 0.20} top={-size * 0.06} />
    </>
  );
}
/* ─────────────────────────────────────────────────────────────── */

export default function HamsterCharacter({
  type    = 'golden',
  stage   = 0,
  mood    = 'happy',
  size    = 120,
  animate = true,
}: {
  type?:    HamsterType;
  stage?:   HamsterStage;
  mood?:    HamsterMood;
  size?:    number;
  animate?: boolean;          // false → 정적 표시 (선택 카드 등)
}) {
  const translateY = useRef(new Animated.Value(0)).current;
  const scale      = useRef(new Animated.Value(1)).current;
  const rotate     = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!animate) {
      translateY.setValue(0);
      scale.setValue(1);
      rotate.setValue(0);
      return;
    }

    const { bounceDuration, bounceHeight, scaleDelta, wobble } = ANIM_PARAMS[mood];

    /* 위-아래 바운스 */
    const bounceAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(translateY, {
          toValue: -bounceHeight,
          duration: bounceDuration / 2,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: bounceDuration / 2,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE,
        }),
      ]),
    );

    /* 숨쉬기 scale */
    const breatheAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1 + scaleDelta,
          duration: bounceDuration * 0.8,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: bounceDuration * 0.8,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE,
        }),
      ]),
    );

    /* excited 전용 좌우 흔들기 */
    const wobbleAnim = wobble
      ? Animated.loop(
          Animated.sequence([
            Animated.timing(rotate, {
              toValue: 1,
              duration: 180,
              easing: Easing.inOut(Easing.quad),
              useNativeDriver: USE_NATIVE,
            }),
            Animated.timing(rotate, {
              toValue: -1,
              duration: 360,
              easing: Easing.inOut(Easing.quad),
              useNativeDriver: USE_NATIVE,
            }),
            Animated.timing(rotate, {
              toValue: 0,
              duration: 180,
              easing: Easing.inOut(Easing.quad),
              useNativeDriver: USE_NATIVE,
            }),
          ]),
        )
      : null;

    bounceAnim.start();
    breatheAnim.start();
    wobbleAnim?.start();

    return () => {
      bounceAnim.stop();
      breatheAnim.stop();
      wobbleAnim?.stop();
      translateY.setValue(0);
      scale.setValue(1);
      rotate.setValue(0);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mood, animate]);

  const rotateDeg = rotate.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-6deg', '0deg', '6deg'],
  });

  const Hamster = TYPE_MAP[type] ?? GoldenHamster;

  return (
    <View style={{ position: 'relative' }}>
      <Animated.View
        style={{
          transform: [
            { translateY },
            { scale },
            { rotate: rotateDeg },
          ],
        }}
      >
        <Hamster stage={stage} mood={mood} size={size} />
      </Animated.View>
      {/* 수면 모드: Zzz 버블 오버레이 */}
      {mood === 'sleepy' && animate && <ZzzOverlay size={size} />}
    </View>
  );
}
