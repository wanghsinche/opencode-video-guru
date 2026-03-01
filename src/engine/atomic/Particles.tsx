import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from 'remotion';

export type ParticleDensity = 'low' | 'medium' | 'high';

export const AdaptiveParticles: React.FC<{ density: ParticleDensity; color: string }> = ({ density, color }) => {
  const frame = useCurrentFrame();
  
  const count = density === 'high' ? 100 : density === 'medium' ? 50 : 20;
  
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 1920,
      y: Math.random() * 1080,
      size: Math.random() * 4 + 2,
      speed: Math.random() * 2 + 1,
      offset: Math.random() * 1000,
    }));
  }, [count]);

  return (
    <AbsoluteFill style={{ overflow: 'hidden', pointerEvents: 'none' }}>
      {particles.map((p) => {
        let x = p.x;
        let y = (p.y - frame * p.speed + 1080) % 1080;
        x = p.x + Math.sin((frame + p.offset) * 0.03) * 30;
        let opacity = interpolate(Math.sin((frame + p.offset) * 0.05), [-1, 1], [0.1, 0.5]);

        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              backgroundColor: color,
              opacity,
              boxShadow: `0 0 ${p.size * 2}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
