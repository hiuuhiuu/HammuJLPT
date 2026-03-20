import Svg, { Circle, Ellipse, Path, G, Rect, Polygon, Line } from 'react-native-svg';

interface IconProps {
  color: string;
  size?: number;
  focused?: boolean;
}

// 🏠 홈 아이콘 — 귀여운 집
export function HomeIcon({ color, size = 28, focused }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      {/* 지붕 */}
      <Path d="M14 4 L25 14 L22 14 L22 24 L6 24 L6 14 L3 14 Z" fill={color} opacity={focused ? 1 : 0.5} />
      {/* 굴뚝 */}
      <Rect x="18" y="7" width="3" height="6" fill={color} opacity={focused ? 0.85 : 0.4} rx="1" />
      {/* 문 */}
      <Rect x="11" y="17" width="6" height="7" rx="3" fill="white" opacity={0.9} />
      {/* 창문 */}
      <Rect x="7" y="16" width="4" height="4" rx="1" fill="white" opacity={0.9} />
      {/* 창문 십자 */}
      <Line x1="9" y1="16" x2="9" y2="20" stroke={color} strokeWidth="0.8" opacity={focused ? 0.7 : 0.4} />
      <Line x1="7" y1="18" x2="11" y2="18" stroke={color} strokeWidth="0.8" opacity={focused ? 0.7 : 0.4} />
      {/* 굴뚝 연기 (focused 시) */}
      {focused && (
        <>
          <Path d="M19 6 Q20 4 19 2" stroke={color} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity={0.5} />
          <Path d="M21 7 Q22 5 21 3" stroke={color} strokeWidth="1.2" fill="none" strokeLinecap="round" opacity={0.35} />
        </>
      )}
    </Svg>
  );
}

// 📚 학습 아이콘 — 귀여운 책
export function StudyIcon({ color, size = 28, focused }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      {/* 책 뒷면 */}
      <Rect x="8" y="5" width="14" height="19" rx="2.5" fill={color} opacity={focused ? 0.35 : 0.2} />
      {/* 책 앞면 */}
      <Rect x="6" y="4" width="14" height="19" rx="2.5" fill={color} opacity={focused ? 1 : 0.5} />
      {/* 책 척추 */}
      <Rect x="6" y="4" width="3" height="19" rx="1.5" fill={color} opacity={focused ? 0.7 : 0.35} />
      {/* 줄 */}
      <Line x1="11" y1="9" x2="18" y2="9" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity={0.85} />
      <Line x1="11" y1="12" x2="18" y2="12" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity={0.85} />
      <Line x1="11" y1="15" x2="16" y2="15" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity={0.85} />
      {/* 별 스티커 (focused) */}
      {focused && (
        <Path
          d="M19 19 L20 22 L23 22 L20.5 24 L21.5 27 L19 25 L16.5 27 L17.5 24 L15 22 L18 22 Z"
          fill="#FFD700"
        />
      )}
    </Svg>
  );
}

// 🐹 햄스터 아이콘 — 미니 햄스터 얼굴
export function HamsterIcon({ color, size = 28, focused }: IconProps) {
  const opacity = focused ? 1 : 0.5;
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      {/* 귀 왼쪽 */}
      <Circle cx="7" cy="8" r="4.5" fill={color} opacity={opacity} />
      <Circle cx="7" cy="8" r="2.8" fill="#FFB3BA" opacity={opacity} />
      {/* 귀 오른쪽 */}
      <Circle cx="21" cy="8" r="4.5" fill={color} opacity={opacity} />
      <Circle cx="21" cy="8" r="2.8" fill="#FFB3BA" opacity={opacity} />
      {/* 머리 */}
      <Circle cx="14" cy="16" r="11" fill={color} opacity={opacity} />
      {/* 볼 */}
      <Ellipse cx="7.5" cy="18" rx="4" ry="2.8" fill="#FFB3BA" opacity={focused ? 0.65 : 0.4} />
      <Ellipse cx="20.5" cy="18" rx="4" ry="2.8" fill="#FFB3BA" opacity={focused ? 0.65 : 0.4} />
      {/* 눈 왼쪽 */}
      <Circle cx="10.5" cy="13.5" r={focused ? 2.8 : 2.2} fill="#1A0A00" />
      <Circle cx="9.5" cy="12.5" r={focused ? 1.2 : 0.9} fill="white" />
      {/* 눈 오른쪽 */}
      <Circle cx="17.5" cy="13.5" r={focused ? 2.8 : 2.2} fill="#1A0A00" />
      <Circle cx="16.5" cy="12.5" r={focused ? 1.2 : 0.9} fill="white" />
      {/* 코 */}
      <Ellipse cx="14" cy="17.5" rx="1.8" ry="1.4" fill="#FF8FA3" opacity={opacity} />
      {/* 입 */}
      <Path d="M11.5 19.5 Q14 22 16.5 19.5" stroke="#1A0A00" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity={opacity} />
    </Svg>
  );
}

// 🏆 랭킹 아이콘 — 귀여운 트로피
export function RankingIcon({ color, size = 28, focused }: IconProps) {
  const opacity = focused ? 1 : 0.5;
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      {/* 트로피 몸통 */}
      <Path
        d="M9 5 L19 5 L19 16 Q19 22 14 22 Q9 22 9 16 Z"
        fill={color}
        opacity={opacity}
      />
      {/* 왼쪽 손잡이 */}
      <Path d="M9 8 Q4 8 4 13 Q4 17 9 16" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity={opacity} />
      {/* 오른쪽 손잡이 */}
      <Path d="M19 8 Q24 8 24 13 Q24 17 19 16" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity={opacity} />
      {/* 받침대 기둥 */}
      <Rect x="12.5" y="22" width="3" height="3" fill={color} opacity={opacity} />
      {/* 받침대 */}
      <Rect x="9" y="25" width="10" height="2.5" rx="1.2" fill={color} opacity={opacity} />
      {/* 별 */}
      {focused ? (
        <Path
          d="M14 9 L15 12 L18 12 L15.5 14 L16.5 17 L14 15 L11.5 17 L12.5 14 L10 12 L13 12 Z"
          fill="#FFD700"
        />
      ) : (
        <Path
          d="M14 10 L14.8 12.5 L17.5 12.5 L15.4 14 L16.2 16.5 L14 15 L11.8 16.5 L12.6 14 L10.5 12.5 L13.2 12.5 Z"
          fill="white"
          opacity={0.7}
        />
      )}
    </Svg>
  );
}

// ⚙️ 설정 아이콘 — 귀여운 톱니바퀴
export function SettingsIcon({ color, size = 28, focused }: IconProps) {
  const opacity = focused ? 1 : 0.5;
  return (
    <Svg width={size} height={size} viewBox="0 0 28 28">
      {/* 톱니바퀴 본체 */}
      <Circle cx="14" cy="14" r="8" fill={color} opacity={opacity} />
      {/* 톱니들 */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <Rect
          key={deg}
          x="12.5"
          y="3"
          width="3"
          height="5"
          rx="1"
          fill={color}
          opacity={opacity}
          transform={`rotate(${deg}, 14, 14)`}
        />
      ))}
      {/* 중앙 원 */}
      <Circle cx="14" cy="14" r="4" fill="white" opacity={0.9} />
      {/* 중앙 점 */}
      <Circle cx="14" cy="14" r="2" fill={color} opacity={opacity} />
    </Svg>
  );
}
