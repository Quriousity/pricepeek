interface SparklineProps {
  data: number[];
  /** 추이 방향에 따른 색상 */
  direction?: "down" | "up" | "flat";
  className?: string;
}

/**
 * 의존성 없는 순수 SVG 스파크라인.
 * 시세 카드/상세에서 최근 추이를 가볍게 보여줍니다.
 */
export function Sparkline({ data, direction = "down", className }: SparklineProps) {
  const width = 100;
  const height = 32;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((value, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((value - min) / range) * height;
    return [x, y] as const;
  });

  const line = points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `0,${height} ${line} ${width},${height}`;

  // 시세가 내려가면(=소비자에게 유리) 브랜드 그린, 오르면 경고색
  const stroke =
    direction === "up" ? "#f43f5e" : direction === "flat" ? "#94a3b8" : "#059669";
  const fill =
    direction === "up" ? "#fecdd3" : direction === "flat" ? "#e2e8f0" : "#d1fae5";

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden
    >
      <polygon points={area} fill={fill} opacity={0.5} />
      <polyline
        points={line}
        fill="none"
        stroke={stroke}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
