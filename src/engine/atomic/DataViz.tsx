import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';

/**
 * AnimatedCounter: Smoothly animates a number from 0 or a start value to the target value.
 */
export const AnimatedCounter: React.FC<{
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
}> = ({ value, prefix = '', suffix = '', decimals = 0, delay = 0, duration = 30, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 100 },
    durationInFrames: duration,
  });

  const displayValue = interpolate(progress, [0, 1], [0, value]);

  return (
    <div style={{ ...style, fontVariantNumeric: 'tabular-nums' }}>
      {prefix}
      {displayValue.toFixed(decimals)}
      {suffix}
    </div>
  );
};

/**
 * ProgressRing: An animated circular progress indicator.
 */
export const ProgressRing: React.FC<{
  percent: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ percent, size = 200, strokeWidth = 15, color = '#FFD700', delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const offset = circumference - (spr * percent) / 100 * circumference;

  return (
    <div style={{ ...style, width: size, height: size, position: 'relative' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Background Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Progress Bar */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      <div style={{
        position: 'absolute',
        top: 0, left: 0, width: '100%', height: '100%',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        fontSize: size * 0.2, fontWeight: 'bold', color: 'white'
      }}>
        {Math.round(spr * percent)}%
      </div>
    </div>
  );
};

/**
 * Sparkline: A simple, animated trend line.
 */
export const Sparkline: React.FC<{
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ data, width = 300, height = 100, color = '#00FF7F', delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 90 },
  });

  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min;

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((val - min) / range) * height;
    return `${x},${y}`;
  }).join(' ');

  const pathLength = 1000; // Arbitrary high value for stroke-dasharray

  return (
    <div style={style}>
      <svg width={width} height={height}>
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="3"
          points={points}
          strokeDasharray={pathLength}
          strokeDashoffset={pathLength * (1 - spr)}
          style={{ filter: `drop-shadow(0 0 5px ${color})` }}
        />
      </svg>
    </div>
  );
};
