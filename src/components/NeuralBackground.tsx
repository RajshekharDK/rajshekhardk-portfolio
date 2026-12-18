import {useEffect, useRef} from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: 'purple' | 'indigo' | 'slate';
}

export function NeuralBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 24 : 46;
      particles = Array.from({length: count}, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.4 + 0.8,
        hue: idx % 3 === 0 ? 'purple' : idx % 2 === 0 ? 'indigo' : 'slate',
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (p.hue === 'purple') {
          ctx.fillStyle = 'rgba(167, 139, 250, 0.45)';
        } else if (p.hue === 'indigo') {
          ctx.fillStyle = 'rgba(99, 102, 241, 0.35)';
        } else {
          ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
        }
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame();

    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#04060E]"
      aria-hidden="true"
    >
      {/* Navy & electric purple atmospheric radial washes */}
      <div
        className="absolute -top-40 left-1/4 h-[560px] w-[560px] -translate-x-1/2 rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(124, 58, 237, 0.48) 0%, rgba(30, 58, 138, 0.25) 55%, transparent 100%)',
        }}
      />
      <div
        className="absolute top-1/3 right-[-10%] h-[520px] w-[520px] rounded-full opacity-30 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(37, 99, 235, 0.36) 0%, rgba(15, 23, 42, 0.4) 60%, transparent 100%)',
        }}
      />
      <div
        className="absolute bottom-[-12%] left-1/2 h-[440px] w-[620px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(109, 40, 217, 0.38) 0%, rgba(15, 23, 42, 0.2) 65%, transparent 100%)',
        }}
      />
      {/* Subtle hairline grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(226, 232, 240, 0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 232, 240, 0.6) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
