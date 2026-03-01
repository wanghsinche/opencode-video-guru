import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/**
 * CornerBracket: An animated corner bracket to frame specific areas.
 */
export const CornerBracket: React.FC<{
  size?: number;
  strokeWidth?: number;
  color?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ size = 40, strokeWidth = 4, color = '#FFD700', delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const animatedSize = spr * size;

  return (
    <div style={{ ...style, width: size, height: size, position: 'relative' }}>
      <svg width={size} height={size}>
        {/* Top-Left Corner */}
        <path
          d={`M0,${animatedSize} L0,0 L${animatedSize},0`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          style={{ filter: `drop-shadow(0 0 5px ${color})` }}
        />
      </svg>
    </div>
  );
};

/**
 * TargetingReticle: An animated HUD element that "locks on" to the center.
 */
export const TargetingReticle: React.FC<{
  size?: number;
  color?: string;
  delay?: number;
}> = ({ size = 300, color = '#00BFFF', delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 10, stiffness: 60 },
  });

  const rotate = interpolate(spr, [0, 1], [-45, 0]);
  const scale = interpolate(spr, [0, 1], [1.5, 1]);
  const opacity = interpolate(spr, [0, 1], [0, 1]);

  return (
    <div style={{
      width: size, height: size,
      position: 'absolute', top: '50%', left: '50%',
      transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${scale})`,
      opacity,
      pointerEvents: 'none',
      zIndex: 50,
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0 }}> <CornerBracket size={40} color={color} /> </div>
      <div style={{ position: 'absolute', top: 0, right: 0, transform: 'rotate(90deg)' }}> <CornerBracket size={40} color={color} /> </div>
      <div style={{ position: 'absolute', bottom: 0, left: 0, transform: 'rotate(-90deg)' }}> <CornerBracket size={40} color={color} /> </div>
      <div style={{ position: 'absolute', bottom: 0, right: 0, transform: 'rotate(180deg)' }}> <CornerBracket size={40} color={color} /> </div>
      
      {/* Central Cross */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        width: '40px', height: '2px', backgroundColor: color,
        transform: 'translate(-50%, -50%)',
        opacity: spr * 0.5,
      }} />
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        width: '2px', height: '40px', backgroundColor: color,
        transform: 'translate(-50%, -50%)',
        opacity: spr * 0.5,
      }} />
    </div>
  );
};

/**
 * StatusPill: A badge-like component for status updates.
 */
export const StatusPill: React.FC<{
  text: string;
  color?: string;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ text, color = '#00FF7F', delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  return (
    <div style={{
      ...style,
      display: 'inline-flex',
      alignItems: 'center',
      padding: '5px 15px',
      borderRadius: '20px',
      background: `rgba(${parseInt(color.slice(1,3),16)}, ${parseInt(color.slice(3,5),16)}, ${parseInt(color.slice(5,7),16)}, 0.1)`,
      border: `1px solid ${color}`,
      color: color,
      fontSize: '14px',
      fontWeight: 'bold',
      fontFamily: 'Inter, sans-serif',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      opacity: spr,
      transform: `scale(${interpolate(spr, [0, 1], [0.8, 1])})`,
      boxShadow: `0 0 10px ${color}44`,
    }}>
      <div style={{
        width: '8px', height: '8px', borderRadius: '50%',
        background: color, marginRight: '10px',
        opacity: frame % 60 < 30 ? 1 : 0.5, // Blinking dot
      }} />
      {text}
    </div>
  );
};

/**
 * TickerTape: A scrolling horizontal text/stock ticker.
 */
export const TickerTape: React.FC<{
  items: string[];
  speed?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ items, speed = 1, color = '#FFFFFF', style }) => {
  const frame = useCurrentFrame();
  const text = items.join('   •   ');
  const x = -(frame * speed) % 100; // Simplified loop

  return (
    <div style={{
      ...style,
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      background: 'rgba(0, 0, 0, 0.5)',
      padding: '10px 0',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      width: '100%',
    }}>
      <div style={{
        display: 'inline-block',
        fontSize: '20px',
        fontFamily: 'monospace',
        color: color,
        transform: `translateX(${x}%)`,
      }}>
        {text} {text} {text}
      </div>
    </div>
  );
};
