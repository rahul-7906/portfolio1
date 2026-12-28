import { useEffect, useRef } from 'react';

/**
 * High-legibility, zero-dependency 2D Canvas particle text morpher (60fps).
 * Uses dense fine ivory/brass particles (fillRect — 5x faster than arc()) paired with
 * a crisp translucent glyph backing layer that settles in after each morph so every letter
 * of PORTFOLIO, THE JOURNEY, and RAHUL MELKANI is 100% effortless to read.
 */
export default function ParticleMorph({
  text,
  yRatio = 0.46,
  paused = false,
}: {
  text: string;
  yRatio?: number;
  paused?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetTextRef = useRef(text);
  const yRatioRef = useRef(yRatio);
  const settleRef = useRef(0);
  const particlesRef = useRef<
    Array<{
      x: number;
      y: number;
      tx: number;
      ty: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      brass: boolean;
      phase: number;
    }>
  >([]);
  const sizeRef = useRef({ w: 0, h: 0 });
  const fontRef = useRef(120);
  const sampleFnRef = useRef<((str: string, yr: number) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || paused) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const MAX_PARTICLES = window.innerWidth < 640 ? 1500 : 3200;

    const sampleText = (str: string, yr: number) => {
      const { w, h } = sizeRef.current;
      if (!w || !h) return;

      const off = document.createElement('canvas');
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');
      if (!octx) return;

      const maxWidth = w * 0.84;
      let fontSize = Math.min(w * 0.145, h * 0.22, 168);
      octx.font = `700 ${fontSize}px "Bebas Neue", Impact, sans-serif`;
      const measured = octx.measureText(str).width;
      if (measured > maxWidth) {
        fontSize = Math.max(38, fontSize * (maxWidth / measured));
        octx.font = `700 ${fontSize}px "Bebas Neue", Impact, sans-serif`;
      }
      fontRef.current = fontSize;

      octx.fillStyle = '#ffffff';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillText(str, w / 2, h * yr);

      const img = octx.getImageData(0, 0, w, h).data;
      const step = w < 640 ? 4 : 3;
      const pts: Array<{ x: number; y: number }> = [];
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          if (img[(y * w + x) * 4 + 3] > 128) {
            pts.push({ x, y });
          }
        }
      }

      // Shuffle so morph transitions scatter organically
      for (let i = pts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pts[i];
        pts[i] = pts[j];
        pts[j] = tmp;
      }

      const chosen = pts.slice(0, MAX_PARTICLES);
      const existing = particlesRef.current;
      settleRef.current = 0;

      if (existing.length === 0) {
        particlesRef.current = Array.from({ length: MAX_PARTICLES }, (_, i) => {
          const p = chosen[i % Math.max(1, chosen.length)] ?? { x: w / 2, y: h / 2 };
          return {
            x: w / 2 + (Math.random() - 0.5) * w * 0.85,
            y: h / 2 + (Math.random() - 0.5) * h * 0.65,
            tx: p.x,
            ty: p.y,
            vx: 0,
            vy: 0,
            size: Math.random() * 1.15 + 1.05,
            alpha: Math.random() * 0.35 + 0.62,
            brass: Math.random() < 0.2,
            phase: Math.random() * Math.PI * 2,
          };
        });
      } else {
        for (let i = 0; i < existing.length; i++) {
          const p = existing[i];
          if (i < chosen.length) {
            p.tx = chosen[i].x;
            p.ty = chosen[i].y;
            p.alpha = Math.random() * 0.35 + 0.62;
          } else {
            p.tx = Math.random() * w;
            p.ty = Math.random() * h;
            p.alpha = Math.random() * 0.12 + 0.04;
          }
          const angle = Math.atan2(p.y - h / 2, p.x - w / 2) + (Math.random() - 0.5) * 0.85;
          const kick = Math.random() * 2.1 + 0.5;
          p.vx += Math.cos(angle) * kick;
          p.vy += Math.sin(angle) * kick;
        }
      }
    };

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      sizeRef.current = { w, h };
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sampleText(targetTextRef.current, yRatioRef.current);
    };

    sampleFnRef.current = sampleText;

    const boot = () => {
      resize();
      window.addEventListener('resize', resize);
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(boot);
    } else {
      boot();
    }

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(32, now - last) / 16.67;
      last = now;
      const { w, h } = sizeRef.current;
      ctx.clearRect(0, 0, w, h);

      // Smoothly fade in a crisp solid glyph core as particles settle -> razor-sharp readability!
      settleRef.current = Math.min(1, settleRef.current + 0.022 * dt);
      const coreAlpha = Math.max(0, settleRef.current - 0.25) * 0.92;
      if (coreAlpha > 0.01 && w > 0) {
        ctx.save();
        ctx.font = `700 ${fontRef.current}px "Bebas Neue", Impact, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(229,19,43,0.38)';
        ctx.shadowBlur = 18;
        ctx.fillStyle = `rgba(244,243,239,${coreAlpha * 0.72})`;
        ctx.fillText(targetTextRef.current, w / 2, h * yRatioRef.current);
        ctx.restore();
      }

      const list = particlesRef.current;
      const t = now * 0.002;
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        const dx = p.tx - p.x;
        const dy = p.ty - p.y;
        p.vx = (p.vx + dx * 0.058 * dt) * Math.pow(0.8, dt);
        p.vy = (p.vy + dy * 0.058 * dt) * Math.pow(0.8, dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const twinkle = 0.82 + 0.18 * Math.sin(t * 2 + p.phase);
        const a = p.alpha * twinkle;
        ctx.fillStyle = p.brass ? `rgba(255,90,110,${a})` : `rgba(244,241,236,${a})`;
        ctx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      sampleFnRef.current = null;
    };
  }, [paused]);

  useEffect(() => {
    targetTextRef.current = text;
    yRatioRef.current = yRatio;
    sampleFnRef.current?.(text, yRatio);
  }, [text, yRatio]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
    />
  );
}
