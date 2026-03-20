import Svg, { Ellipse, Path, Line } from 'react-native-svg';

interface SeedIconProps {
  size?: number;
}

/**
 * 해바라기씨 아이콘
 * 타원형 씨앗 + 세로 줄무늬 (실제 해바라기씨 외형)
 */
export default function SeedIcon({ size = 20 }: SeedIconProps) {
  const w = size;
  const h = size * 1.5;

  return (
    <Svg width={w} height={h} viewBox="0 0 20 30">
      {/* 씨앗 본체 - 타원형, 어두운 줄무늬 배경 */}
      <Ellipse cx="10" cy="15" rx="8" ry="13" fill="#3B2A1A" />

      {/* 밝은 줄무늬 (해바라기씨 특유의 세로 선) */}
      <Path
        d="M 6 3 Q 6 15 6.5 27"
        stroke="#C8A87A"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M 10 2 Q 10 15 10 28"
        stroke="#D4B48A"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M 14 3 Q 14 15 13.5 27"
        stroke="#C8A87A"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* 끝부분 살짝 뾰족하게 - 위 */}
      <Ellipse cx="10" cy="3.5" rx="3" ry="2" fill="#3B2A1A" />
      {/* 끝부분 - 아래 */}
      <Ellipse cx="10" cy="26.5" rx="3.5" ry="2.5" fill="#2A1E10" />

      {/* 하이라이트 (광택) */}
      <Ellipse cx="7.5" cy="10" rx="1.2" ry="3.5" fill="#6B4E2A" opacity="0.6" />
    </Svg>
  );
}
