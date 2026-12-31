import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkle: number;
  phase: number;
  speed: number;
}

/** Frame budget: a slow drift does not need more than ~30 fps. */
const FRAME_MS = 1000 / 30;

/**
 * Inner-page background: a slow, twinkling starfield on a plain 2D canvas.
 * It replaced a three.js scene, so these pages no longer download three.js
 * (~126 KB gzip) just to draw dots. Background.tsx mounts it only on larger,
 * fine-pointer screens without reduced motion; it pauses while the tab is
 * hidden.
 */
const Starfield: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // White stars on dark, indigo on light (as before).
    const color = isDark ? 'rgb(255, 255, 255)' : 'rgb(79, 70, 229)';
    const maxAlpha = isDark ? 0.8 : 0.55;

    let stars: Star[] = [];
    let width = 0;
    let height = 0;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(260, Math.round((width * height) / 6500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.1 + 0.3,
        alpha: Math.random() * 0.6 + 0.2,
        twinkle: Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.06 + 0.02,
      }));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      for (const s of stars) {
        // Slow upward drift, wrapping at the top edge.
        s.y -= s.speed;
        if (s.y < -2) {
          s.y = height + 2;
          s.x = Math.random() * width;
        }
        const a = s.alpha * (1 - s.twinkle + s.twinkle * Math.sin(time * 0.0015 + s.phase));
        ctx.globalAlpha = Math.max(0, Math.min(maxAlpha, a));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    let frameId = 0;
    let last = 0;
    const loop = (time: number) => {
      frameId = requestAnimationFrame(loop);
      if (time - last < FRAME_MS) return;
      last = time;
      draw(time);
    };
    const start = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(loop);
    };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(frameId) : start());

    build();
    draw(0);
    start();
    window.addEventListener('resize', build);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', build);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [isDark]);

  return (
    <div
      className={`fixed inset-0 -z-10 w-full h-full pointer-events-none ${isDark ? 'bg-[#020617]' : 'bg-gradient-to-br from-slate-50 to-slate-200'} transition-colors duration-500`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <div className={`absolute inset-0 bg-gradient-to-b from-transparent ${isDark ? 'via-[#020617]/50 to-[#020617]/90' : 'via-transparent to-white/60'}`} />
    </div>
  );
};

export default Starfield;
