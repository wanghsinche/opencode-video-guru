import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';

export const SideInText: React.FC<{ text: string; style?: React.CSSProperties; delay?: number }> = ({ text, style, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 100 },
  });
  
  const x = interpolate(spr, [0, 1], [-100, 0]);
  const opacity = interpolate(spr, [0, 1], [0, 1]);

  return (
    <div style={{ ...style, transform: `translateX(${x}px)`, opacity }}>
      {text}
    </div>
  );
};

export const WordPopText: React.FC<{ text: string; style?: React.CSSProperties; delay?: number }> = ({ text, style, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(' ');
  
  return (
    <div style={{ ...style, display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {words.map((word, i) => {
        const spr = spring({
          frame: frame - delay - i * 3,
          fps,
          config: { damping: 8, stiffness: 120 },
        });
        const scale = interpolate(spr, [0, 1], [0.5, 1]);
        const opacity = interpolate(spr, [0, 1], [0, 1]);
        return (
          <span key={i} style={{ display: 'inline-block', margin: '0 10px', transform: `scale(${scale})`, opacity }}>
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const GlowRevealText: React.FC<{ text: string; style?: React.CSSProperties; delay?: number; accent: string }> = ({ text, style, delay = 0, accent }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, 30], [0, 1], {
    easing: Easing.out(Easing.quad),
  });
  const blur = interpolate(frame - delay, [0, 30], [20, 0]);
  const letterSpacing = interpolate(frame - delay, [0, 60], [10, 2], {
    easing: Easing.out(Easing.quad),
  });
  
  return (
    <div style={{ 
      ...style, 
      opacity, 
      filter: `blur(${blur}px)`, 
      letterSpacing: `${letterSpacing}px`,
      textShadow: `0 0 ${interpolate(frame - delay, [0, 60], [0, 20])}px ${accent}`
    }}>
      {text}
    </div>
  );
};
