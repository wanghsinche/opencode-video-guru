import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/**
 * Scanline: A vertical moving line overlay that simulates a CRT/Digital monitor scan.
 */
export const Scanline: React.FC<{
  color?: string;
  speed?: number;
  opacity?: number;
}> = ({ color = 'rgba(255, 255, 255, 0.1)', speed = 0.05, opacity = 0.3 }) => {
  const frame = useCurrentFrame();
  const y = (frame * speed * 100) % 100;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: `${y}%`,
          left: 0,
          right: 0,
          height: '2px',
          backgroundColor: color,
          opacity,
          boxShadow: `0 0 10px ${color}`,
          zIndex: 999,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Vignette: A gradient overlay to focus attention on the center.
 */
export const Vignette: React.FC<{
  intensity?: number;
  color?: string;
}> = ({ intensity = 0.5, color = '#000000' }) => {
  return (
    <AbsoluteFill style={{
      pointerEvents: 'none',
      background: `radial-gradient(circle, transparent 40%, ${color} 100%)`,
      opacity: intensity,
      zIndex: 998,
    }} />
  );
};

/**
 * NoiseOverlay: A subtle digital grain effect.
 */
export const NoiseOverlay: React.FC<{
  opacity?: number;
}> = ({ opacity = 0.05 }) => {
  return (
    <AbsoluteFill style={{
      pointerEvents: 'none',
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      opacity,
      zIndex: 997,
    }} />
  );
};

/**
 * GlitchEffect: A wrapper that applies a temporary distortion to its children.
 * Refined to be subtle and sporadic digital noise.
 */
export const GlitchEffect: React.FC<{
  children: React.ReactNode;
  active?: boolean;
  intensity?: number;
}> = ({ children, active = false, intensity = 0.3 }) => {
  const frame = useCurrentFrame();

  if (!active) return <>{children}</>;

  // Only glitch very briefly on specific frame intervals
  const isGlitching = (frame % 120 === 0) || (frame % 150 === 10) || (frame % 180 === 5);
  
  if (!isGlitching) return <>{children}</>;

  // Subtle digital artifacts
  const x = (Math.random() - 0.5) * 10 * intensity;
  const y = (Math.random() - 0.5) * 6 * intensity;
  const scale = 1 + (Math.random() * 0.02 * intensity);

  return (
    <div style={{
      transform: `translate(${x}px, ${y}px) scale(${scale})`,
      filter: frame % 2 === 0 ? `hue-rotate(15deg) contrast(1.1)` : 'none',
      opacity: 0.98,
    }}>
      {children}
    </div>
  );
};
