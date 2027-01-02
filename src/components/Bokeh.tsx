import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface Light {
  x: number;
  y: number;
  r: number;
  hue: number;
  alpha: number;
  phase: number;
}

/** Frame budget: the drift is slow, ~30 fps is plenty. */
const FRAME_MS = 1000 / 30;

/**
 * Hobbies / Contact background: soft out-of-focus lights drifting gently, on a
 * plain 2D canvas (it used to be a three.js scene, which pulled ~126 KB gzip
 * of three.js onto these pages). Background.tsx mounts it only on larger,
 * fine-pointer screens without reduced motion; it pauses while the tab is
 * hidden.
 */
const Bokeh: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let lights: Light[] = [];
    let width = 0;
    let height = 0;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const unit = Math.min(width, height);
      lights = Array.from({ length: 36 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: unit * (Math.random() * 0.09 + 0.02),
        // Blue-violet on dark, cyan-blue on light (as before).
        hue: (isDark ? 216 : 180) + Math.random() * 72,
        alpha: Math.random() * 0.25 + 0.08,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.0004;
      for (const l of lights) {
        const x = l.x + Math.cos(t + l.phase) * 24;
        const y = l.y + Math.sin(t * 0.8 + l.phase) * 24;
        const g = ctx.createRadialGradient(x, y, 0, x, y, l.r);
        g.addColorStop(0, `hsla(${l.hue}, 70%, 55%, ${l.alpha})`);
        g.addColorStop(0.7, `hsla(${l.hue}, 70%, 55%, ${l.alpha * 0.6})`);
        g.addColorStop(1, `hsla(${l.hue}, 70%, 55%, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, l.r, 0, Math.PI * 2);
        ctx.fill();
      }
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
      className={`fixed inset-0 -z-10 w-full h-full pointer-events-none ${isDark ? 'bg-[#020617]' : 'bg-slate-50'} transition-colors duration-500`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};

export default Bokeh;
