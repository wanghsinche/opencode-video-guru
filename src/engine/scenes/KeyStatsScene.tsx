import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  Img,
} from 'remotion';
import { AnimatedCounter, ProgressRing, Sparkline } from '../atomic/DataViz';
import { StatusPill, CornerBracket } from '../atomic/HUDElements';
import { Scanline, Vignette } from '../atomic/Overlays';
import { CameraMovement } from '../atomic/Transitions';

export const KeyStatsScene: React.FC<{
  title: string;
  subtitle?: string;
  stats: Array<{ label: string; value: number; prefix?: string; suffix?: string; trend?: number[] }>;
  bgPath: string;
  illustrationPath?: string;
  accent: string;
  cameraType?: any;
  visualEffects?: string[];
}> = ({ title, subtitle, stats, bgPath, illustrationPath, accent, cameraType = 'static', visualEffects = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  // Animation for illustration
  const illustOpacity = interpolate(frame, [30, 60], [0, 0.3]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0E17', color: 'white' }}>
      {/* Background with Camera Movement */}
      <CameraMovement type={cameraType}>
        <AbsoluteFill>
          <Img
            src={staticFile(bgPath)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.3) blur(2px)',
            }}
          />
        </AbsoluteFill>
      </CameraMovement>

      {/* Pixabay Illustration - Minimal Background Accent */}
      {illustrationPath && (
        <AbsoluteFill style={{ opacity: illustOpacity, pointerEvents: 'none' }}>
           <Img 
             src={staticFile(illustrationPath)} 
             style={{
               position: 'absolute',
               bottom: '10%',
               right: '5%',
               width: '20%',
               filter: `blur(1.5px) drop-shadow(0 0 20px ${accent}11) brightness(0.6) contrast(0.8)`,
               transform: `translateY(${Math.sin(frame * 0.02) * 15}px) scale(${1 + Math.cos(frame * 0.01) * 0.02})`,
               mixBlendMode: 'screen',
             }}
           />
        </AbsoluteFill>
      )}

      <AbsoluteFill style={{ padding: '100px 100px 80px 100px' }}>
        {/* Title and Corner Brackets */}
        <div style={{ position: 'relative', display: 'inline-block', marginBottom: '40px' }}>
          <div style={{ position: 'absolute', top: -20, left: -20 }}> <CornerBracket size={30} color={accent} delay={20} /> </div>
          <div style={{ position: 'absolute', top: -20, right: -20, transform: 'rotate(90deg)' }}> <CornerBracket size={30} color={accent} delay={20} /> </div>
          
          {subtitle && (
            <div style={{ 
              fontSize: '20px', 
              color: accent, 
              fontWeight: 'bold', 
              letterSpacing: '3px', 
              textTransform: 'uppercase',
              marginBottom: '10px',
              opacity: spr
            }}>
              {subtitle}
            </div>
          )}
          
          <h1 style={{
            fontSize: '70px',
            margin: 0,
            fontFamily: 'Inter, sans-serif',
            fontWeight: '900',
            textTransform: 'uppercase',
            letterSpacing: '5px',
            opacity: spr,
            transform: `scale(${interpolate(spr, [0, 1], [0.9, 1])})`,
          }}>
            {title}
          </h1>
          <div style={{
            width: '100%',
            height: '4px',
            background: accent,
            marginTop: '10px',
            transform: `scaleX(${spr})`,
            transformOrigin: 'left',
          }} />
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '40px',
          marginTop: '40px',
        }}>
          {stats.map((stat, i) => (
            <div
              key={i}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '40px',
                borderLeft: `4px solid ${accent}`,
                backdropFilter: 'blur(10px)',
                opacity: spring({ frame: frame - 40 - i * 10, fps, config: { damping: 15 } }),
                transform: `translateY(${interpolate(spring({ frame: frame - 40 - i * 10, fps, config: { damping: 15 } }), [0, 1], [50, 0])}px)`,
              }}
            >
              <div style={{ fontSize: '24px', color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', marginBottom: '15px', letterSpacing: '2px' }}>
                {stat.label}
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '15px' }}>
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  delay={60 + i * 10}
                  style={{ fontSize: '72px', fontWeight: '900', color: 'white', textShadow: `0 0 30px ${accent}44` }}
                />
              </div>
              
              {/* Optional Trendline */}
              {stat.trend && (
                <div style={{ marginTop: '20px' }}>
                  <Sparkline data={stat.trend} color={accent} width={250} delay={80 + i * 10} />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Status Pills */}
        <div style={{ position: 'absolute', bottom: '100px', left: '100px', display: 'flex', gap: '20px' }}>
          <StatusPill text="Live Market Data" color={accent} delay={120} />
          <StatusPill text="Alibaba ($BABA)" color="#00FF7F" delay={140} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
