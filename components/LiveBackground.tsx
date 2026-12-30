'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: number;
  alpha: number;
  boost: number;
}

const PALETTE = [210, 230, 262, 190]; // blue / cyan / violet / teal

export default function LiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parallax = parallaxRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let raf = 0;
    let particles: Particle[] = [];

    // Pointer state (normalized -1..1), smoothed for buttery motion
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, active: false };

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.active = true;
    };
    const onPointerLeave = () => { pointer.active = false; };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const seed = () => {
      const count = Math.min(80, Math.floor((width * height) / 20000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.8 + 0.6,
        hue: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: Math.random() * 0.5 + 0.25,
        boost: 0,
      }));
    };

    let t = 0;
    const INFLUENCE_RADIUS = 170;

    const draw = () => {
      t += 0.004;

      // Smooth pointer follow
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      const mx = pointer.x * width;
      const my = pointer.y * height;

      // Parallax the aurora blobs toward the pointer
      if (parallax) {
        parallax.style.transform = `translate3d(${pointer.x * -28}px, ${pointer.y * -20}px, 0)`;
      }

      ctx.clearRect(0, 0, width, height);

      // Slow breathing wave of color behind particles
      const waveX = width * 0.5 + Math.sin(t * 1.6) * width * 0.28;
      const waveY = height * 0.35 + Math.cos(t * 1.2) * height * 0.22;
      const glow = ctx.createRadialGradient(waveX, waveY, 0, waveX, waveY, Math.max(width, height) * 0.55);
      glow.addColorStop(0, 'rgba(91, 157, 255, 0.08)');
      glow.addColorStop(0.5, 'rgba(160, 107, 255, 0.05)');
      glow.addColorStop(1, 'rgba(62, 230, 255, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Pointer glow — follows the cursor/touch
      if (pointer.active) {
        const pg = ctx.createRadialGradient(mx, my, 0, mx, my, 280);
        pg.addColorStop(0, 'rgba(91, 157, 255, 0.12)');
        pg.addColorStop(0.4, 'rgba(139, 92, 246, 0.07)');
        pg.addColorStop(1, 'rgba(62, 230, 255, 0)');
        ctx.fillStyle = pg;
        ctx.fillRect(0, 0, width, height);
      }

      const linkDist = 130;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // Pointer influence: nearby particles are gently pushed away and brighten
        p.boost *= 0.92;
        if (pointer.active) {
          const dx = p.x - mx;
          const dy = p.y - my;
          const dist = Math.hypot(dx, dy);
          if (dist < INFLUENCE_RADIUS && dist > 0.01) {
            const force = (1 - dist / INFLUENCE_RADIUS) * 0.9;
            p.vx += (dx / dist) * force * 0.06;
            p.vy += (dy / dist) * force * 0.06;
            p.boost = Math.min(1, p.boost + force * 0.08);
          }
        }

        // keep velocities sane
        p.vx = Math.max(-0.6, Math.min(0.6, p.vx));
        p.vy = Math.max(-0.6, Math.min(0.6, p.vy));

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        // gentle sine wobble keeps motion organic
        p.x += Math.sin(t * 2 + p.y * 0.01) * 0.12;
        p.y += Math.cos(t * 1.7 + p.x * 0.01) * 0.12;
      }

      // connecting lines between particles
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const strength = (1 - dist / linkDist) * 0.16;
            ctx.strokeStyle = `hsla(${(a.hue + b.hue) / 2}, 90%, 72%, ${strength})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // lines from boosted particles to the pointer
      if (pointer.active) {
        ctx.lineWidth = 0.7;
        for (const p of particles) {
          if (p.boost < 0.15) continue;
          const dx = p.x - mx;
          const dy = p.y - my;
          const dist = Math.hypot(dx, dy);
          if (dist < INFLUENCE_RADIUS * 1.6) {
            ctx.strokeStyle = `hsla(${p.hue}, 95%, 75%, ${p.boost * 0.22})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }
      }

      // particles (pre-rendered glow sprite — shadowBlur per-particle is too expensive)
      for (const p of particles) {
        const alpha = Math.min(1, p.alpha + p.boost * 0.6);
        const radius = p.radius + p.boost * 1.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 95%, 70%, ${alpha * 0.12})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 95%, 74%, ${alpha})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);

    if (reduceMotion) {
      draw();
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Drifting aurora blobs (parallax wrapper reacts to pointer) */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        <div className="absolute -top-32 -left-32 w-[42rem] h-[42rem] rounded-full bg-primary/25 blur-[120px] animate-aurora-a" />
        <div className="absolute top-1/3 -right-40 w-[38rem] h-[38rem] rounded-full bg-accent/20 blur-[120px] animate-aurora-b" />
        <div className="absolute -bottom-40 left-1/4 w-[36rem] h-[36rem] rounded-full bg-cyan/15 blur-[120px] animate-aurora-c" />
      </div>
      {/* Particle network canvas */}
      <canvas ref={canvasRef} className="absolute inset-0" />
      {/* Vignette to keep edges readable */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(4,6,15,0.55)_100%)]" />
    </div>
  );
}
