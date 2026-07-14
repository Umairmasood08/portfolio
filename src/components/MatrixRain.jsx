import { useEffect, useRef } from 'react';

// Canvas "digital rain" effect in the site's NVIDIA-green (#76B900).
// intensity: 'subtle' (contained bg, e.g. Hero section) | 'full' (loader fill)
export default function MatrixRain({ intensity = 'subtle', className = '' }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const glyphs = '01アイウエオカキクケコサシスセソタチツテト';
    const fontSize = intensity === 'full' ? 16 : 14;
    // continuous, slow, per-frame motion (no frame-skipping — that's what
    // caused the chunky/flickery look) + a low per-frame trail fade
    const opts = {
      subtle: { fade: 0.045, alpha: 0.32, speed: 0.35 },
      full: { fade: 0.06, alpha: 0.8, speed: 0.55 },
    }[intensity];

    let cols = 0, drops = [], cells = [], bright = [], w = 0, h = 0;
    const randomGlyph = () => glyphs[Math.floor(Math.random() * glyphs.length)];

    const setup = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      if (!w || !h) return;
      cols = Math.floor(w / fontSize);
      drops = Array.from({ length: cols }, () => Math.random() * -h / fontSize);
      cells = Array.from({ length: cols }, randomGlyph);
      bright = Array.from({ length: cols }, () => Math.random() > 0.92);
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, w, h);
    };
    setup();

    const resizeObserver = new ResizeObserver(setup);
    resizeObserver.observe(canvas);
    window.addEventListener('resize', setup);

    const draw = () => {
      if (!w || !h) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      ctx.fillStyle = `rgba(0,0,0,${opts.fade})`;
      ctx.fillRect(0, 0, w, h);
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < cols; i++) {
        // glyphs mostly persist while falling — only rarely mutate,
        // which is what reads as "smooth" instead of static-noise flicker
        if (Math.random() < 0.015) cells[i] = randomGlyph();

        const y = drops[i] * fontSize;
        const x = i * fontSize;

        ctx.fillStyle = bright[i]
          ? `rgba(210,255,160,${opts.alpha})`
          : `rgba(118,185,0,${opts.alpha * 0.5})`;
        ctx.fillText(cells[i], x, y);

        drops[i] += opts.speed;
        if (y > h && Math.random() > 0.985) {
          drops[i] = 0;
          bright[i] = Math.random() > 0.92;
        }
      }
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      resizeObserver.disconnect();
      window.removeEventListener('resize', setup);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: 'block', width: '100%', height: '100%', background: '#000' }}
    />
  );
}