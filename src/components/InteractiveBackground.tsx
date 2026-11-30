import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  alpha: number;
  color: string;
  glow: boolean;
}

const PARTICLE_COLORS = [
  '184, 114, 246', // #B872F6 violet
  '150, 130, 255', // #9682FF lavender-indigo
  '226, 212, 250', // soft lavender-white
];

/**
 * Full-viewport interactive background layer:
 * - Smooth cursor-following radial spotlight (via CSS variables, 0 React re-renders)
 * - Multi-layer parallax offsets (--parallax-x, --parallax-y)
 * - Lightweight 60fps floating particle canvas with gentle cursor response
 */
export function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');

    let isReducedMotion = reducedMotionQuery.matches;
    const isCoarsePointer = coarsePointerQuery.matches;

    let targetX = window.innerWidth * 0.35;
    let targetY = window.innerHeight * 0.3;
    let currentX = targetX;
    let currentY = targetY;
    let targetBoost = 1;
    let currentBoost = 1;
    let pointerActive = false;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (isCoarsePointer || isReducedMotion) return;
      targetX = e.clientX;
      targetY = e.clientY;
      pointerActive = true;

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, .glass, .glass-subtle, input, textarea'),
      );
      targetBoost = isInteractive ? 1.32 : 1;
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      targetBoost = 1;
    };

    // Canvas particle setup
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const particles: Particle[] = [];

    const createParticles = (width: number, height: number) => {
      particles.length = 0;
      const count = isCoarsePointer
        ? 16
        : Math.min(36, Math.max(20, Math.floor((width * height) / 48000)));

      for (let i = 0; i < count; i++) {
        const radius = 0.9 + Math.random() * 2.1;
        const baseAlpha = 0.14 + Math.random() * 0.38;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.24,
          vy: (Math.random() - 0.5) * 0.22 - 0.05,
          radius,
          baseAlpha,
          alpha: baseAlpha,
          color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
          glow: i % 3 === 0,
        });
      }
    };

    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      if (particles.length === 0) {
        createParticles(width, height);
      }
    };

    resizeCanvas();

    const drawStaticParticles = () => {
      if (!canvas || !ctx) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.baseAlpha})`;
        ctx.fill();
      }
    };

    const tick = () => {
      if (document.hidden || isReducedMotion) {
        rafId = 0;
        return;
      }

      const width = window.innerWidth;
      const height = window.innerHeight;

      // Smooth lerp for cursor spotlight & multi-layer parallax
      if (!isCoarsePointer) {
        currentX += (targetX - currentX) * 0.09;
        currentY += (targetY - currentY) * 0.09;
        currentBoost += (targetBoost - currentBoost) * 0.08;

        const normX = (currentX / Math.max(1, width) - 0.5) * 2;
        const normY = (currentY / Math.max(1, height) - 0.5) * 2;

        root.style.setProperty('--cursor-x', `${currentX.toFixed(1)}px`);
        root.style.setProperty('--cursor-y', `${currentY.toFixed(1)}px`);
        root.style.setProperty('--spotlight-boost', currentBoost.toFixed(3));
        root.style.setProperty('--parallax-x', normX.toFixed(4));
        root.style.setProperty('--parallax-y', normY.toFixed(4));
      }

      // Particle simulation
      if (canvas && ctx) {
        ctx.clearRect(0, 0, width, height);
        const repelRadius = 135;

        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;

          if (pointerActive && !isCoarsePointer) {
            const dx = p.x - currentX;
            const dy = p.y - currentY;
            const distSq = dx * dx + dy * dy;
            if (distSq < repelRadius * repelRadius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / repelRadius) * 0.42;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
              p.alpha = Math.min(0.85, p.baseAlpha + force * 0.55);
            } else {
              p.alpha += (p.baseAlpha - p.alpha) * 0.05;
            }
          }

          // Wrap edges seamlessly
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;

          if (p.glow) {
            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4.5);
            grad.addColorStop(0, `rgba(${p.color}, ${p.alpha})`);
            grad.addColorStop(1, `rgba(${p.color}, 0)`);
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * 4.5, 0, Math.PI * 2);
            ctx.fillStyle = grad;
            ctx.fill();
          }

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (isReducedMotion) {
        drawStaticParticles();
        return;
      }
      if (!rafId && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        startLoop();
      }
    };

    const handleMotionPreference = (e: MediaQueryListEvent) => {
      isReducedMotion = e.matches;
      if (isReducedMotion && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        root.style.setProperty('--parallax-x', '0');
        root.style.setProperty('--parallax-y', '0');
        drawStaticParticles();
      } else {
        startLoop();
      }
    };

    if (!isCoarsePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('pointerleave', handlePointerLeave);
    }
    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotionQuery.addEventListener('change', handleMotionPreference);

    startLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener('change', handleMotionPreference);
    };
  }, []);

  return (
    <div className="interactive-bg-layers" aria-hidden="true">
      <div className="cursor-spotlight" />
      <canvas ref={canvasRef} className="particle-canvas" />
    </div>
  );
}
