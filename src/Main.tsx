import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Img,
  Sequence,
  staticFile,
  spring,
} from 'remotion';
import React from 'react';
import { videoData } from './engine/data';
import { SideInText, WordPopText, GlowRevealText } from './engine/atomic/Typography';
import { AdaptiveParticles, ParticleDensity } from './engine/atomic/Particles';
import { CameraMovement, TransitionEffect } from './engine/atomic/Transitions';
import { KeyStatsScene } from './engine/scenes/KeyStatsScene';
import { TargetingReticle, StatusPill, CornerBracket } from './engine/atomic/HUDElements';
import { Scanline, Vignette, GlitchEffect } from './engine/atomic/Overlays';
import { AnimatedCounter, ProgressRing } from './engine/atomic/DataViz';

const KPIDashboard: React.FC<{
  kpis: any[];
  accent: string;
}> = ({ kpis, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        position: 'absolute',
        top: '100px',
        left: '160px',
        right: '160px',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        gap: '40px',
        zIndex: 100,
      }}
    >
      {kpis.map((kpi, i) => {
        const spr = spring({
          frame: frame - 40 - i * 5,
          fps,
          config: { damping: 12, stiffness: 100 },
        });
        const opacity = interpolate(spr, [0, 1], [0, 1]);
        const y = interpolate(spr, [0, 1], [-20, 0]);

        return (
          <div
            key={i}
            style={{
              background: 'rgba(10, 14, 23, 0.6)',
              borderBottom: `3px solid ${accent}`,
              padding: '8px 20px',
              backdropFilter: 'blur(10px)',
              opacity,
              transform: `translateY(${y}px)`,
              boxShadow: `0 4px 15px rgba(0,0,0,0.3)`,
              flex: '0 1 auto',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                fontSize: '16px',
                color: 'rgba(255, 255, 255, 0.6)',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              {kpi.label}
            </div>
            <div
              style={{
                fontSize: '36px',
                color: 'white',
                fontWeight: '900',
                fontFamily: 'Inter, sans-serif',
                display: 'flex',
                alignItems: 'baseline',
                textShadow: `0 0 20px ${accent}44`,
              }}
            >
              {kpi.component === 'AnimatedCounter' ? (
                <AnimatedCounter
                  value={kpi.value}
                  prefix={kpi.prefix}
                  suffix={kpi.suffix}
                  decimals={typeof kpi.value === 'number' && kpi.value % 1 !== 0 ? 2 : 0}
                  delay={50 + i * 5}
                />
              ) : kpi.component === 'ProgressRing' ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                   <ProgressRing percent={kpi.value} size={30} strokeWidth={4} color={accent} delay={50 + i * 5} />
                </div>
              ) : (
                <span>{kpi.prefix}{kpi.value}{kpi.suffix}</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const HUDLayer: React.FC<{
  elements: string[];
  accent: string;
}> = ({ elements, accent }) => {
  return (
    <>
      {elements.includes('TargetingReticle') && <TargetingReticle color={accent} />}
      {elements.includes('CornerBracket') && (
        <>
          <CornerBracket size={40} color={accent} style={{ position: 'absolute', top: 100, left: 100 }} />
          <CornerBracket size={40} color={accent} style={{ position: 'absolute', top: 100, right: 100, transform: 'rotate(90deg)' }} />
          <CornerBracket size={40} color={accent} style={{ position: 'absolute', bottom: 100, left: 100, transform: 'rotate(-90deg)' }} />
          <CornerBracket size={40} color={accent} style={{ position: 'absolute', bottom: 100, right: 100, transform: 'rotate(180deg)' }} />
        </>
      )}
      {elements.includes('StatusPill') && (
        <StatusPill
          text="LIVE TRADING"
          color={accent}
          style={{ position: 'absolute', bottom: 100, left: 160 }}
        />
      )}
    </>
  );
};

const StandardScene: React.FC<{
  scene: any;
  index: number;
  accent: string;
  cameraType: any;
}> = ({ scene, index, accent, cameraType }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { title, subtitle, bg_path, illustration_path, graphics_path, kpis, hud_elements = [] } = scene;
  
  // Animation for the main graphic
  const floatSpr = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 50 },
  });
  
  const graphicOpacity = interpolate(frame, [0, 20], [0, 1]);
  const graphicScale = interpolate(floatSpr, [0, 1], [0.8, 1]);
  const floatingY = Math.sin(frame * 0.05) * 20;

  // Animation for illustration
  const illustOpacity = interpolate(frame, [20, 40], [0, 0.4]);

  return (
    <AbsoluteFill>
      {/* Dynamic Background with Camera Movement */}
      <CameraMovement type={cameraType}>
        <AbsoluteFill>
          <Img
            src={staticFile(bg_path)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.4) saturate(1.2) contrast(1.1) blur(2px)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at center, transparent 0%, #0A0E17 100%)`,
              opacity: 0.8,
            }}
          />
        </AbsoluteFill>
      </CameraMovement>

      {/* Pixabay Illustration - Minimal Background Accent */}
      {illustration_path && (
        <AbsoluteFill style={{ opacity: illustOpacity, pointerEvents: 'none' }}>
           <Img 
             src={staticFile(illustration_path)} 
             style={{
               position: 'absolute',
               bottom: '5%',
               right: '5%',
               width: '25%',
               filter: `blur(2px) drop-shadow(0 0 20px ${accent}11) contrast(0.9) brightness(0.7)`,
               transform: `scale(${1 + Math.sin(frame * 0.015) * 0.03})`,
               mixBlendMode: 'screen',
             }}
           />
        </AbsoluteFill>
      )}

      {/* Static Overlays & UI (Not affected by CameraMovement) */}
      <AdaptiveParticles density="medium" color={accent} />
      
      {/* HUD Elements */}
      <HUDLayer elements={hud_elements} accent={accent} />
      
      {/* KPI Dashboard */}
      {kpis && <KPIDashboard kpis={kpis} accent={accent} />}

      {/* Content Container */}
      <AbsoluteFill
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '120px 100px 80px 100px',
        }}
      >
        {/* Typography Section */}
        <div
          style={{
            color: 'white',
            flex: '0 0 850px',
            fontFamily: 'Inter, sans-serif',
            zIndex: 10,
          }}
        >
          {subtitle && (
            <div style={{
              fontSize: '24px',
              color: accent,
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '4px',
              marginBottom: '10px',
              opacity: interpolate(frame, [10, 30], [0, 1]),
            }}>
              {subtitle}
            </div>
          )}
          <div style={{ marginBottom: '20px' }}>
            {index % 3 === 0 ? (
              <SideInText 
                text={title} 
                style={{ fontSize: '80px', fontWeight: '900', color: 'white', lineHeight: '1.1' }} 
              />
            ) : index % 3 === 1 ? (
              <WordPopText 
                text={title} 
                style={{ fontSize: '80px', fontWeight: '900', color: 'white', lineHeight: '1.1', justifyContent: 'flex-start' }} 
              />
            ) : (
              <GlowRevealText 
                text={title} 
                accent={accent}
                style={{ fontSize: '80px', fontWeight: '900', color: 'white', lineHeight: '1.1' }} 
              />
            )}
          </div>

          <div
            style={{
              width: '120px',
              height: '8px',
              backgroundColor: accent,
              marginBottom: '40px',
              transform: `scaleX(${interpolate(frame, [20, 50], [0, 1], { extrapolateRight: 'clamp' })})`,
              transformOrigin: 'left',
            }}
          />
        </div>

        {/* SVG Graphics Section */}
        <div
          style={{
            flex: '1',
            height: '600px',
            filter: `drop-shadow(0 0 50px ${accent}44)`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: graphicOpacity,
            transform: `scale(${graphicScale}) translateY(${floatingY}px)`,
          }}
        >
          <Img
            src={staticFile(graphics_path)}
            style={{
              maxHeight: '100%',
              maxWidth: '550px',
              objectFit: 'contain',
            }}
          />
        </div>
      </AbsoluteFill>
      
      {/* Bottom Bar Decor */}
      <div 
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '10px',
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
          opacity: 0.5,
        }}
      />
    </AbsoluteFill>
  );
};

const SceneContent: React.FC<{
  scene: any;
  index: number;
  accent: string;
}> = ({ scene, index, accent }) => {
  const frame = useCurrentFrame();
  const duration = scene.duration_frames;
  const visual_effects = scene.visual_effects || [];
  
  // Map storyboard camera names to CameraMovement types
  const cameraMap: Record<string, any> = {
    "Slow Zoom In": "slow_zoom_in",
    "Pan Right": "pan_right",
    "Tilt Up": "tilt_up",
    "Dolly Out": "dolly_out",
    "Rotate around Center": "rotate_center"
  };
  const cameraType = cameraMap[scene.camera] || (index % 2 === 0 ? "slow_zoom" : "pan_right");

  return (
    <TransitionEffect type={index % 2 === 0 ? "slide_left" : "glitch_dissolve"} frame={frame} duration={duration}>
      <GlitchEffect active={visual_effects.includes('GlitchEffect')}>
        {/* Overlays only if requested */}
        {visual_effects.includes('Vignette') && <Vignette intensity={0.4} />}
        {visual_effects.includes('Scanline') && <Scanline opacity={0.08} color={accent} speed={0.02} />}
        
        {scene.template === 'KeyStatsScene' ? (
          <KeyStatsScene
            title={scene.title}
            subtitle={scene.subtitle}
            stats={scene.stats}
            bgPath={scene.bg_path}
            illustrationPath={scene.illustration_path}
            accent={accent}
            cameraType={cameraType}
            visualEffects={visual_effects}
          />
        ) : (
          <StandardScene scene={scene} index={index} accent={accent} cameraType={cameraType} />
        )}
      </GlitchEffect>
    </TransitionEffect>
  );
};

export const Main: React.FC = () => {
  let cumulativeFrames = 0;
  const { primary, secondary, accent } = videoData.colors;
  const colors = [primary, secondary, accent];

  return (
    <AbsoluteFill style={{ backgroundColor: videoData.colors.background }}>
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;800;900&display=swap');`}
      </style>
      {videoData.scenes.map((scene, i) => {
        const from = cumulativeFrames;
        const duration = scene.duration_frames;
        cumulativeFrames += duration;
        
        const sceneAccent = colors[i % colors.length];

        return (
          <Sequence key={scene.id} from={from} durationInFrames={duration}>
            <SceneContent scene={scene} index={i} accent={sceneAccent} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
