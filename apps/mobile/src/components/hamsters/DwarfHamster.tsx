import React from 'react';
import Svg, { Circle, Ellipse, Path, Line, Rect, Polygon, G, Defs, RadialGradient, Stop } from 'react-native-svg';
import { STAGE_PARAMS, getMouthPath, isSleepy } from './shared';
import type { HamsterProps } from './shared';

// 드워프 햄스터 — 회록색, 등 줄무늬
export function DwarfHamster({ stage = 0, mood = 'happy', size = 120 }: HamsterProps) {
  const p = STAGE_PARAMS[stage];
  const cx = 50;
  const headCY = 50;

  const FUR    = '#8B9E90';
  const STRIPE = '#5A6E60';
  const BELLY  = '#D4E0D8';
  const EAR_IN = '#D0A0A0';
  const BLUSH  = 'rgba(200,120,120,0.25)';
  const MOUTH_C = '#6A7860';
  const PAW    = '#D0A0A0';

  const sleepy = isSleepy(mood);

  return (
    <Svg viewBox="0 0 100 115" width={size} height={size * 1.15}>
      <Defs>
        <RadialGradient id="dwarfFur" cx="40%" cy="30%" r="65%">
          <Stop offset="0%" stopColor="#A0B4A8" />
          <Stop offset="100%" stopColor={FUR} />
        </RadialGradient>
        <RadialGradient id="dwarfBelly" cx="50%" cy="30%" r="70%">
          <Stop offset="0%" stopColor="#E8F0EC" />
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

      {/* 귀 */}
      <Ellipse cx={cx - p.headR * 0.65} cy={p.earY} rx={p.earR} ry={p.earR} fill="url(#dwarfFur)"/>
      <Ellipse cx={cx + p.headR * 0.65} cy={p.earY} rx={p.earR} ry={p.earR} fill="url(#dwarfFur)"/>
      <Ellipse cx={cx - p.headR * 0.65} cy={p.earY} rx={p.earR * 0.65} ry={p.earR * 0.65} fill={EAR_IN}/>
      <Ellipse cx={cx + p.headR * 0.65} cy={p.earY} rx={p.earR * 0.65} ry={p.earR * 0.65} fill={EAR_IN}/>

      {/* 몸통 */}
      <Ellipse cx={cx} cy={p.bodyY} rx={p.bodyRx} ry={p.bodyRy} fill="url(#dwarfFur)"/>

      {/* 등줄기 (몸통) */}
      <Rect
        x={cx - 3}
        y={p.bodyY - p.bodyRy}
        width={6}
        height={p.bodyRy * 1.8}
        rx={3}
        fill={STRIPE}
        opacity={0.45}
      />

      {/* 팔 */}
      <Ellipse cx={cx - p.bodyRx + p.armRx - 2} cy={p.armY} rx={p.armRx} ry={p.armRy} fill="url(#dwarfFur)"/>
      <Ellipse cx={cx + p.bodyRx - p.armRx + 2} cy={p.armY} rx={p.armRx} ry={p.armRy} fill="url(#dwarfFur)"/>
      <Ellipse cx={cx - p.bodyRx + p.armRx - 2} cy={p.armY + p.armRy * 0.3} rx={p.armRx * 0.65} ry={p.armRy * 0.55} fill={PAW}/>
      <Ellipse cx={cx + p.bodyRx - p.armRx + 2} cy={p.armY + p.armRy * 0.3} rx={p.armRx * 0.65} ry={p.armRy * 0.55} fill={PAW}/>

      {/* 머리 */}
      <Circle cx={cx} cy={headCY} r={p.headR} fill="url(#dwarfFur)"/>

      {/* 등줄기 (머리) */}
      <Rect
        x={cx - 3}
        y={headCY - p.headR}
        width={6}
        height={p.headR * 1.2}
        rx={3}
        fill={STRIPE}
        opacity={0.35}
      />

      {/* 배 */}
      <Ellipse cx={cx} cy={p.bellyY} rx={p.bellyRx} ry={p.bellyRy} fill="url(#dwarfBelly)"/>

      {/* 발 */}
      <Ellipse cx={cx - p.bodyRx * 0.55} cy={p.feetY} rx={9} ry={6} fill="url(#dwarfFur)"/>
      <Ellipse cx={cx + p.bodyRx * 0.55} cy={p.feetY} rx={9} ry={6} fill="url(#dwarfFur)"/>
      <Ellipse cx={cx - p.bodyRx * 0.55} cy={p.feetY} rx={6} ry={4} fill={PAW}/>
      <Ellipse cx={cx + p.bodyRx * 0.55} cy={p.feetY} rx={6} ry={4} fill={PAW}/>

      {/* 뺨 */}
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

      {/* 코 */}
      <Ellipse cx={cx} cy={p.noseY} rx={3.5} ry={2.5} fill="#FF9999"/>

      {/* 입 */}
      <Path d={getMouthPath(mood, cx, p.mouthY)} stroke={MOUTH_C} strokeWidth="1.5" fill="none" strokeLinecap="round"/>

      {/* hungry: 군침 */}
      {mood === 'hungry' && (
        <Ellipse cx={cx - 3} cy={p.mouthY + 7} rx={2.5} ry={3.5} fill="rgba(100,160,255,0.5)"/>
      )}

      {/* 수염 */}
      <Line x1={cx - p.headR + 2} y1={p.noseY - 1} x2={cx - 10} y2={p.noseY - 2} stroke={FUR} strokeWidth="0.8" opacity={0.5}/>
      <Line x1={cx - p.headR + 2} y1={p.noseY + 3} x2={cx - 10} y2={p.noseY + 2} stroke={FUR} strokeWidth="0.8" opacity={0.5}/>
      <Line x1={cx + 10} y1={p.noseY - 2} x2={cx + p.headR - 2} y2={p.noseY - 1} stroke={FUR} strokeWidth="0.8" opacity={0.5}/>
      <Line x1={cx + 10} y1={p.noseY + 2} x2={cx + p.headR - 2} y2={p.noseY + 3} stroke={FUR} strokeWidth="0.8" opacity={0.5}/>
    </Svg>
  );
}
