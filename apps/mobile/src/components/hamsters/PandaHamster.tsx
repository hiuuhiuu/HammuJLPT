import React from 'react';
import Svg, { Circle, Ellipse, Path, Line, Polygon, G, Defs, RadialGradient, Stop } from 'react-native-svg';
import { STAGE_PARAMS, getMouthPath, isSleepy } from './shared';
import type { HamsterProps } from './shared';

// 판다 햄스터 — 흰색 + 검은 귀, 눈 패치, 옆구리 패치
export function PandaHamster({ stage = 0, mood = 'happy', size = 120 }: HamsterProps) {
  const p = STAGE_PARAMS[stage];
  const cx = 50;
  const headCY = 50;

  const FUR    = '#EEEAE4';
  const PATCH  = '#2A2A2A';
  const BELLY  = '#F2EEE8';
  const BLUSH  = 'rgba(220,120,120,0.25)';
  const MOUTH_C = '#554444';
  const PAW    = '#FFD0D0';

  const sleepy = isSleepy(mood);

  return (
    <Svg viewBox="0 0 100 115" width={size} height={size * 1.15}>
      <Defs>
        <RadialGradient id="pandaFur" cx="40%" cy="30%" r="65%">
          <Stop offset="0%" stopColor="#FAFAF8" />
          <Stop offset="100%" stopColor={FUR} />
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

      {/* 귀 (검정) */}
      <Ellipse cx={cx - p.headR * 0.65} cy={p.earY} rx={p.earR} ry={p.earR} fill={PATCH}/>
      <Ellipse cx={cx + p.headR * 0.65} cy={p.earY} rx={p.earR} ry={p.earR} fill={PATCH}/>

      {/* 몸통 */}
      <Ellipse cx={cx} cy={p.bodyY} rx={p.bodyRx} ry={p.bodyRy} fill="url(#pandaFur)"/>

      {/* 몸통 양옆 검정 패치 */}
      <Ellipse cx={cx - p.bodyRx * 0.8} cy={p.bodyY} rx={p.bodyRx * 0.38} ry={p.bodyRy * 0.65} fill={PATCH} opacity={0.8}/>
      <Ellipse cx={cx + p.bodyRx * 0.8} cy={p.bodyY} rx={p.bodyRx * 0.38} ry={p.bodyRy * 0.65} fill={PATCH} opacity={0.8}/>

      {/* 팔 */}
      <Ellipse cx={cx - p.bodyRx + p.armRx - 2} cy={p.armY} rx={p.armRx} ry={p.armRy} fill="url(#pandaFur)"/>
      <Ellipse cx={cx + p.bodyRx - p.armRx + 2} cy={p.armY} rx={p.armRx} ry={p.armRy} fill="url(#pandaFur)"/>
      <Ellipse cx={cx - p.bodyRx + p.armRx - 2} cy={p.armY + p.armRy * 0.3} rx={p.armRx * 0.65} ry={p.armRy * 0.55} fill={PAW}/>
      <Ellipse cx={cx + p.bodyRx - p.armRx + 2} cy={p.armY + p.armRy * 0.3} rx={p.armRx * 0.65} ry={p.armRy * 0.55} fill={PAW}/>

      {/* 머리 */}
      <Circle cx={cx} cy={headCY} r={p.headR} fill="url(#pandaFur)"/>

      {/* 눈 주위 검정 패치 (머리 위에) */}
      <Ellipse cx={cx - 12} cy={p.eyeY} rx={p.eyeR + 5} ry={p.eyeR + 4} fill={PATCH} opacity={0.82}/>
      <Ellipse cx={cx + 12} cy={p.eyeY} rx={p.eyeR + 5} ry={p.eyeR + 4} fill={PATCH} opacity={0.82}/>

      {/* 배 */}
      <Ellipse cx={cx} cy={p.bellyY} rx={p.bellyRx} ry={p.bellyRy} fill={BELLY}/>

      {/* 발 */}
      <Ellipse cx={cx - p.bodyRx * 0.55} cy={p.feetY} rx={9} ry={6} fill="url(#pandaFur)"/>
      <Ellipse cx={cx + p.bodyRx * 0.55} cy={p.feetY} rx={9} ry={6} fill="url(#pandaFur)"/>
      <Ellipse cx={cx - p.bodyRx * 0.55} cy={p.feetY} rx={6} ry={4} fill={PAW}/>
      <Ellipse cx={cx + p.bodyRx * 0.55} cy={p.feetY} rx={6} ry={4} fill={PAW}/>

      {/* 뺨 */}
      <Ellipse cx={cx - 18} cy={p.eyeY + 10} rx={7} ry={5} fill={BLUSH}/>
      <Ellipse cx={cx + 18} cy={p.eyeY + 10} rx={7} ry={5} fill={BLUSH}/>

      {/* 눈 (패치 위) */}
      {sleepy ? (
        /* 완전히 감긴 눈 — 패치 위에서 흰색 ∪형 (검정 배경 대비) */
        <>
          <Path d={`M ${cx-12-p.eyeR} ${p.eyeY} Q ${cx-12} ${p.eyeY+p.eyeR*1.2} ${cx-12+p.eyeR} ${p.eyeY}`}
            stroke="#DDDDDD" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
          <Path d={`M ${cx+12-p.eyeR} ${p.eyeY} Q ${cx+12} ${p.eyeY+p.eyeR*1.2} ${cx+12+p.eyeR} ${p.eyeY}`}
            stroke="#DDDDDD" strokeWidth="2.2" fill="none" strokeLinecap="round"/>
        </>
      ) : (
        <>
          <Circle cx={cx - 12} cy={p.eyeY} r={p.eyeR} fill="#1A1A1A"/>
          <Circle cx={cx + 12} cy={p.eyeY} r={p.eyeR} fill="#1A1A1A"/>
          <Circle cx={cx - 12 + p.eyeR * 0.35} cy={p.eyeY - p.eyeR * 0.35} r={p.eyeR * 0.33} fill="white"/>
          <Circle cx={cx + 12 + p.eyeR * 0.35} cy={p.eyeY - p.eyeR * 0.35} r={p.eyeR * 0.33} fill="white"/>
        </>
      )}

      {/* 코 */}
      <Ellipse cx={cx} cy={p.noseY} rx={3.5} ry={2.5} fill="#FF9999"/>

      {/* 입 */}
      <Path d={getMouthPath(mood, cx, p.mouthY)} stroke={MOUTH_C} strokeWidth="1.5" fill="none" strokeLinecap="round"/>

      {/* 수염 */}
      <Line x1={cx - p.headR + 4} y1={p.noseY - 1} x2={cx - 14} y2={p.noseY - 2} stroke="#9A9A9A" strokeWidth="0.8" opacity={0.5}/>
      <Line x1={cx - p.headR + 4} y1={p.noseY + 3} x2={cx - 14} y2={p.noseY + 2} stroke="#9A9A9A" strokeWidth="0.8" opacity={0.5}/>
      <Line x1={cx + 14} y1={p.noseY - 2} x2={cx + p.headR - 4} y2={p.noseY - 1} stroke="#9A9A9A" strokeWidth="0.8" opacity={0.5}/>
      <Line x1={cx + 14} y1={p.noseY + 2} x2={cx + p.headR - 4} y2={p.noseY + 3} stroke="#9A9A9A" strokeWidth="0.8" opacity={0.5}/>
    </Svg>
  );
}
