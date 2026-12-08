import React, { useEffect, useRef } from 'react';

export type WeatherParticleMode =
  | 'rain-light'
  | 'rain-heavy'
  | 'embers-smoke'
  | 'dust-tremor'
  | 'cyclone-gale'
  | 'crowd-haze'
  | 'calm';

interface WeatherParticleCanvasProps {
  mode: WeatherParticleMode;
  calmMode: boolean;
  isPaused: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
}

interface SplashRipple {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

export function WeatherParticleCanvas({
  mode,
  calmMode,
  isPaused,
}: WeatherParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isPausedRef = useRef(isPaused);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const width = () => canvas.getBoundingClientRect().width || 800;
    const height = () => canvas.getBoundingClientRect().height || 450;

    if (calmMode || mode === 'calm') {
      ctx.clearRect(0, 0, width(), height());
      return () => window.removeEventListener('resize', resize);
    }

    const particleCount =
      mode === 'rain-heavy'
        ? 110
        : mode === 'cyclone-gale'
        ? 105
        : mode === 'rain-light'
        ? 62
        : mode === 'embers-smoke'
        ? 45
        : mode === 'dust-tremor'
        ? 55
        : 28;

    const particles: Particle[] = Array.from({ length: particleCount }, () =>
      spawnParticle(mode, width(), height(), true)
    );
    const splashes: SplashRipple[] = [];

    let animId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const paused = isPausedRef.current;
      const dt = paused ? 0 : Math.max(0, Math.min(0.05, (now - lastTime) / 1000));
      lastTime = now;

      const w = width();
      const h = height();
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!paused) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.life += dt;
        }

        if (mode === 'rain-light' || mode === 'rain-heavy') {
          const isForeground = i % 3 === 0;
          ctx.strokeStyle = isForeground
            ? `rgba(224, 242, 254, ${Math.min(0.85, p.alpha * 1.15)})`
            : `rgba(186, 230, 253, ${p.alpha * 0.65})`;
          ctx.lineWidth =
            mode === 'rain-heavy'
              ? isForeground
                ? 1.75
                : 1.05
              : isForeground
              ? 1.25
              : 0.85;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.len * 0.28, p.y + p.len);
          ctx.stroke();

          if (!paused && p.y > h * 0.82) {
            if (splashes.length < 22 && Math.random() < (mode === 'rain-heavy' ? 0.42 : 0.25)) {
              splashes.push({
                x: p.x,
                y: h * (0.7 + Math.random() * 0.24),
                r: 1.8,
                alpha: 0.62,
              });
            }
            particles[i] = spawnParticle(mode, w, h, false);
          } else if (!paused && (p.x < -30 || p.y > h + 20)) {
            particles[i] = spawnParticle(mode, w, h, false);
          }
        } else if (mode === 'cyclone-gale') {
          ctx.strokeStyle = `rgba(226, 232, 240, ${p.alpha})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.len * 1.45, p.y + p.len * 0.32);
          ctx.stroke();

          if (!paused && (p.x > w + 40 || p.y > h + 30)) {
            particles[i] = spawnParticle(mode, w, h, false);
          }
        } else if (mode === 'embers-smoke') {
          const driftAlpha = p.alpha * Math.max(0, 1 - p.life / p.maxLife);
          ctx.fillStyle =
            i % 3 === 0
              ? `rgba(249, 115, 22, ${driftAlpha})`
              : `rgba(148, 163, 184, ${driftAlpha * 0.65})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.5, p.size), 0, Math.PI * 2);
          ctx.fill();

          if (!paused && (p.life >= p.maxLife || p.y < -20)) {
            particles[i] = spawnParticle(mode, w, h, false);
          }
        } else if (mode === 'dust-tremor') {
          ctx.fillStyle = `rgba(203, 213, 225, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.5, p.size), 0, Math.PI * 2);
          ctx.fill();

          if (!paused && (p.y > h + 10 || p.life >= p.maxLife)) {
            particles[i] = spawnParticle(mode, w, h, false);
          }
        } else if (mode === 'crowd-haze') {
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.4})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.5, p.size), 0, Math.PI * 2);
          ctx.fill();

          if (!paused && p.life >= p.maxLife) {
            particles[i] = spawnParticle(mode, w, h, false);
          }
        }
      }

      // Surface splashes & twin concentric ripples for rain
      for (let j = splashes.length - 1; j >= 0; j -= 1) {
        const s = splashes[j];
        if (!paused) {
          s.r = Math.max(0.5, s.r + 26 * dt);
          s.alpha -= 1.15 * dt;
        }
        if (s.alpha <= 0 || s.r <= 0) {
          splashes.splice(j, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(224, 242, 254, ${s.alpha})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(
          s.x,
          s.y,
          Math.max(0.5, s.r * 2.05),
          Math.max(0.25, s.r * 0.52),
          0,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        // Micro upward splash droplet near fresh impact
        if (s.r < 5.5) {
          ctx.fillStyle = `rgba(224, 242, 254, ${Math.min(0.85, s.alpha)})`;
          const lift = Math.sin((s.r / 5.5) * Math.PI) * 7;
          ctx.beginPath();
          ctx.arc(s.x - 3, s.y - lift, 1, 0, Math.PI * 2);
          ctx.arc(s.x + 3.5, s.y - lift * 0.85, 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(frame);
    };

    animId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [mode, calmMode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
    />
  );
}

function spawnParticle(
  mode: WeatherParticleMode,
  width: number,
  height: number,
  randomY: boolean
): Particle {
  switch (mode) {
    case 'rain-heavy':
      return {
        x: Math.random() * (width + 120),
        y: randomY ? Math.random() * height : -20 - Math.random() * 40,
        vx: -115 - Math.random() * 45,
        vy: 540 + Math.random() * 190,
        len: 16 + Math.random() * 14,
        size: 1.5,
        alpha: 0.35 + Math.random() * 0.4,
        life: 0,
        maxLife: 3,
      };
    case 'rain-light':
      return {
        x: Math.random() * (width + 80),
        y: randomY ? Math.random() * height : -15 - Math.random() * 30,
        vx: -65 - Math.random() * 25,
        vy: 420 + Math.random() * 120,
        len: 12 + Math.random() * 10,
        size: 1.2,
        alpha: 0.25 + Math.random() * 0.3,
        life: 0,
        maxLife: 3,
      };
    case 'cyclone-gale':
      return {
        x: randomY ? Math.random() * width : -40,
        y: randomY ? Math.random() * height : Math.random() * height * 0.85,
        vx: 420 + Math.random() * 240,
        vy: 110 + Math.random() * 90,
        len: 18 + Math.random() * 18,
        size: 1.5,
        alpha: 0.3 + Math.random() * 0.42,
        life: 0,
        maxLife: 3,
      };
    case 'embers-smoke':
      return {
        x: width * (0.2 + Math.random() * 0.65),
        y: randomY ? Math.random() * height * 0.75 : height * 0.65 + Math.random() * 60,
        vx: -18 + Math.random() * 36,
        vy: -28 - Math.random() * 38,
        len: 4,
        size: 1.4 + Math.random() * 2.4,
        alpha: 0.55 + Math.random() * 0.35,
        life: Math.random() * 1.5,
        maxLife: 3.2 + Math.random() * 2.2,
      };
    case 'dust-tremor':
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : Math.random() * 75,
        vx: -14 + Math.random() * 28,
        vy: 24 + Math.random() * 36,
        len: 3,
        size: 1.2 + Math.random() * 2.2,
        alpha: 0.3 + Math.random() * 0.4,
        life: 0,
        maxLife: 4,
      };
    case 'crowd-haze':
    default:
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 6 + Math.random() * 10,
        vy: -4 + Math.random() * 8,
        len: 2,
        size: 1.5,
        alpha: 0.25 + Math.random() * 0.25,
        life: 0,
        maxLife: 4.5,
      };
  }
}
