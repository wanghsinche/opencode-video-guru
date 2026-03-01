import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';

export const CameraMovement: React.FC<{ 
  type: 'static' | 'slow_zoom' | 'pan_right' | 'dolly_zoom' | 'rotate_clockwise' | 'slow_zoom_in' | 'tilt_up' | 'dolly_out' | 'rotate_center'; 
  children: React.ReactNode 
}> = ({ type, children }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  let transform = '';
  
  if (type === 'static') {
    transform = 'scale(1)';
  } else if (type === 'slow_zoom') {
    const scale = interpolate(frame, [0, 200], [1, 1.1]);
    transform = `scale(${scale})`;
  } else if (type === 'slow_zoom_in') {
    const scale = interpolate(frame, [0, 200], [1, 1.15], {
      easing: Easing.out(Easing.quad),
    });
    transform = `scale(${scale})`;
  } else if (type === 'pan_right') {
    const x = interpolate(frame, [0, 200], [-30, 30]);
    const scale = 1.1;
    transform = `scale(${scale}) translateX(${x}px)`;
  } else if (type === 'tilt_up') {
    const y = interpolate(frame, [0, 200], [20, -20]);
    const scale = 1.1;
    transform = `scale(${scale}) translateY(${y}px)`;
  } else if (type === 'dolly_out') {
    const scale = interpolate(frame, [0, 200], [1.2, 1]);
    transform = `scale(${scale})`;
  } else if (type === 'rotate_center') {
    const rotation = interpolate(frame, [0, 200], [-2, 2]);
    const scale = 1.15;
    transform = `scale(${scale}) rotate(${rotation}deg)`;
  } else if (type === 'dolly_zoom') {
    const scale = interpolate(frame, [0, 200], [1, 1.3]);
    const perspective = interpolate(frame, [0, 200], [1000, 500]);
    transform = `perspective(${perspective}px) scale(${scale})`;
  } else if (type === 'rotate_clockwise') {
    const rotation = interpolate(frame, [0, 200], [0, 5]);
    const scale = 1.1;
    transform = `scale(${scale}) rotate(${rotation}deg)`;
  }

  return (
    <div style={{ width: '100%', height: '100%', transform }}>
      {children}
    </div>
  );
};

export const TransitionEffect: React.FC<{
  type: 'fade' | 'slide_left' | 'glitch_dissolve' | 'geometric_wipe' | 'cross_fade' | 'fade_to_black' | 'glitch_wipe' | 'smooth_fade' | 'scale_pop';
  frame: number;
  duration: number;
  children: React.ReactNode;
}> = ({ type, frame, duration, children }) => {
  let opacity = 1;
  let transform = '';
  let filter = '';

  const entry = 15;
  const exit = duration - 15;

  if (frame < entry) {
    opacity = interpolate(frame, [0, entry], [0, 1]);
    if (type === 'slide_left') {
      transform = `translateX(${interpolate(frame, [0, entry], [100, 0])}px)`;
    } else if (type === 'glitch_dissolve') {
      filter = `blur(${interpolate(frame, [0, entry], [15, 0])}px) brightness(${interpolate(frame, [0, entry], [2, 1])}) contrast(1.2)`;
    }

  } else if (frame > exit) {
    opacity = interpolate(frame, [exit, duration], [1, 0]);
    if (type === 'fade_to_black') {
      // Handled by parent container usually, but we can darken it here
      filter = `brightness(${interpolate(frame, [exit, duration], [1, 0])})`;
    }
  }

  return (
    <AbsoluteFill style={{ opacity, transform, filter }}>
      {children}
    </AbsoluteFill>
  );
};
