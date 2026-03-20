import React from 'react';
import Svg, { Circle, Ellipse, Path, Line, Polygon, G, Defs, RadialGradient, Stop } from 'react-native-svg';
import { STAGE_PARAMS, getMouthPath, isSleepy } from './shared';
import type { HamsterProps } from './shared';

// 크림 햄스터 — 연한 크림색, 선명한 핑크 귀
export function CreamHamster({ stage = 0, mood = 'happy', size = 120 }: HamsterProps) {
  const p = STAGE_PARAMS[stage];
  const cx = 50;
  const headCY = 50;

  const FUR    = '#F2DCC0';
  const BELLY  = '#FAEEE0';
  const EAR_IN = '#FF9EB5';    // 핵심 특징: 선명한 핑크 귀
  const BLUSH  = 'rgba(255,150,180,0.3)';
  const MOUTH_C = '#C48898';
  const PAW    = '#FFD0DC';

  const sleepy = isSleepy(mood);

  return (
    <Svg viewBox="0 0 100 115" width={size} height={size * 1.15}>
      <Defs>
        <RadialGradient id="creamFur" cx="40%" cy="30%" r="65%">
          <Stop offset="0%" stopColor="#FFF0DC" />
          <Stop offset="100%" stopColor={FUR} />
        </RadialGradient>
        <RadialGradient id="creamBelly" cx="50%" cy="30%" r="70%">
          <Stop offset="0%" stopColor="#FFFAF4" />
          <Stop offset="100%" stopColor={BELLY} />
        </RadialGradient>
      </Defs>

      {/* Stage 5 왕관 */}
      {stage === 5 && (
        <G>
          <Polygon points="32,22 50,8 68,22 62,14 50,24 38,14" fill="#FFD700" stroke="#FFA500" strokeWidth="1"/>
          <Circle cx="32" cy="22" r="2.8" fill="#FF6B6B"/>
          <Circle cx="50" cy="8" r="2.8" fill="#6BFFB8"/>
          <Circle cx="68" cy="22" r="2.8" fill="#FF6B6B"/>
        </G>
      )}

      {/* 귀 외부 (크림색) */}
      <Ellipse cx={cx - p.headR * 0.65} cy={p.earY} rx={p.earR} ry={p.earR} fill="url(#creamFur)"/>
      <Ellipse cx={cx + p.headR * 0.65} cy={p.earY} rx={p.earR} ry={p.earR} fill="url(#creamFur)"/>
      {/* 귀 내부 (핵심 특징: 크고 선명한 핑크) */}
      <Ellipse cx={cx - p.headR * 0.65} cy={p.earY} rx={p.earR * 0.78} ry={p.earR * 0.78} fill={EAR_IN}/>
      <Ellipse cx={cx + p.headR * 0.65} cy={p.earY} rx={p.earR * 0.78} ry={p.earR * 0.78} fill={EAR_IN}/>

      {/* 몸통 */}
      <Ellipse cx={cx} cy={p.bodyY} rx={p.bodyRx} ry={p.bodyRy} fill="url(#creamFur)"/>

      {/* 팔 */}
      <Ellipse cx={cx - p.bodyRx + p.armRx - 2} cy={p.armY} rx={p.armRx} ry={p.armRy} fill="url(#creamFur)"/>
      <Ellipse cx={cx + p.bodyRx - p.armRx + 2} cy={p.armY} rx={p.armRx} ry={p.armRy} fill="url(#creamFur)"/>
      <Ellipse cx={cx - p.bodyRx + p.armRx - 2} cy={p.armY + p.armRy * 0.3} rx={p.armRx * 0.65} ry={p.armRy * 0.55} fill={PAW}/>
      <Ellipse cx={cx + p.bodyRx - p.armRx + 2} cy={p.armY + p.armRy * 0.3} rx={p.armRx * 0.65} ry={p.armRy * 0.55} fill={PAW}/>

      {/* 머리 */}
      <Circle cx={cx} cy={headCY} r={p.headR} fill="url(#creamFur)"/>

      {/* 배 */}
      <Ellipse cx={cx} cy={p.bellyY} rx={p.bellyRx} ry={p.bellyRy} fill="url(#creamBelly)"/>

      {/* 발 */}
      <Ellipse cx={cx - p.bodyRx * 0.55} cy={p.feetY} rx={9} ry={6} fill="url(#creamFur)"/>
      <Ellipse cx={cx + p.bodyRx * 0.55} cy={p.feetY} rx={9} ry={6} fill="url(#creamFur)"/>
      <Ellipse cx={cx - p.bodyRx * 0.55} cy={p.feetY} rx={6} ry={4} fill={PAW}/>
      <Ellipse cx={cx + p.bodyRx * 0.55} cy={p.feetY} rx={6} ry={4} fill={PAW}/>

      {/* 뺨 (핑크 블러시) */}
      <Ellipse cx={cx - 16} cy={p.eyeY + 10} rx={7} ry={5} fill={BLUSH}/>
      <Ellipse cx={cx + 16} cy={p.eyeY + 10} rx={7} ry={5} fill={BLUSH}/>

      {/* 눈 */}
      {sleepy ? (
        /* 완전히 감긴 눈 — 아래로 볼록한 ∪형 곡선 */
        <>
          <Path d={`M ${cx-10-p.eyeR} ${p.eyeY} Q ${cx-10} ${p.eyeY+p.eyeR*1.2} ${cx-10+p.eyeR} ${p.eyeY}`}
            stroke="#2A2A2A" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
          <Path d={`M ${cx+10-p.eyeR} ${p.eyeY} Q ${cx+10} ${p.eyeY+p.eyeR*1.2} ${cx+10+p.eyeR} ${p.eyeY}`}
            stroke="#2A2A2A" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
        </>
      ) : (
        <>
          <Circle cx={cx - 10} cy={p.eyeY} r={p.eyeR} fill="#2A2A2A"/>
          <Circle cx={cx + 10} cy={p.eyeY} r={p.eyeR} fill="#2A2A2A"/>
          <Circle cx={cx - 10 + p.eyeR * 0.35} cy={p.eyeY - p.eyeR * 0.35} r={p.eyeR * 0.33} fill="white"/>
          <Circle cx={cx + 10 + p.eyeR * 0.35} cy={p.eyeY - p.eyeR * 0.35} r={p.eyeR * 0.33} fill="white"/>
        </>
      )}

      {/* 코 (핑크) */}
      <Ellipse cx={cx} cy={p.noseY} rx={3.5} ry={2.5} fill={EAR_IN}/>

      {/* 입 */}
      <Path d={getMouthPath(mood, cx, p.mouthY)} stroke={MOUTH_C} strokeWidth="1.5" fill="none" strokeLinecap="round"/>

      {/* hungry: 군침 */}
      {mood === 'hungry' && (
        <Ellipse cx={cx - 3} cy={p.mouthY + 7} rx={2.5} ry={3.5} fill="rgba(100,160,255,0.5)"/>
      )}

      {/* 수염 */}
      <Line x1={cx - p.headR + 2} y1={p.noseY - 1} x2={cx - 10} y2={p.noseY - 2} stroke={FUR} strokeWidth="0.8" opacity={0.6}/>
      <Line x1={cx - p.headR + 2} y1={p.noseY + 3} x2={cx - 10} y2={p.noseY + 2} stroke={FUR} strokeWidth="0.8" opacity={0.6}/>
      <Line x1={cx + 10} y1={p.noseY - 2} x2={cx + p.headR - 2} y2={p.noseY - 1} stroke={FUR} strokeWidth="0.8" opacity={0.6}/>
      <Line x1={cx + 10} y1={p.noseY + 2} x2={cx + p.headR - 2} y2={p.noseY + 3} stroke={FUR} strokeWidth="0.8" opacity={0.6}/>
    </Svg>
  );
}
