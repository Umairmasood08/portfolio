import { useEffect, useState } from 'react';
import MatrixRain from './MatrixRain';

export default function Loader({ onReveal, onComplete }) {
  const [phase, setPhase] = useState(0);
  const [glitch, setGlitch] = useState(false);
  const [scanline, setScanline] = useState(0);
  const [bars, setBars] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // Phase 0→1: scanline sweep (0–400ms)
    const t1 = setTimeout(() => setPhase(1), 400);
    // Phase 1→2: text reveal (400–900ms)
    const t2 = setTimeout(() => setPhase(2), 900);
    // Phase 2→3: bar fills + glitch burst (900–1600ms)
    const t3 = setTimeout(() => setPhase(3), 1100);
    // Glitch bursts
    const tg1 = setTimeout(() => { setGlitch(true); setTimeout(() => setGlitch(false), 80); }, 1200);
    const tg2 = setTimeout(() => { setGlitch(true); setTimeout(() => setGlitch(false), 60); }, 1450);
    // Phase 3→fade (1600ms) — reveal hero now so it appears from behind
    // the matrix as it shrinks/recedes, instead of over plain black
    const t4 = setTimeout(() => { setFade(true); onReveal?.(); }, 2650);
    // Remove loader from DOM after its own zoom-out/fade finishes
    const t5 = setTimeout(() => onComplete?.(), 3650);

    return () => [t1, t2, t3, t4, t5, tg1, tg2].forEach(clearTimeout);
  }, [onComplete]);

  // Animated scanline
  useEffect(() => {
    const id = setInterval(() => setScanline((p) => (p + 4) % 100), 16);
    return () => clearInterval(id);
  }, []);

  // Progress bars fill
  useEffect(() => {
    if (phase < 3) return;
    const id = setInterval(() => setBars((p) => Math.min(p + 3, 100)), 14);
    return () => clearInterval(id);
  }, [phase]);

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: '#0A0A0A',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column',
        fontFamily: "'Courier New', monospace",
        overflow: 'hidden',
        opacity: fade ? 0 : 1,
        transition: fade ? 'opacity 0.9s ease-out' : 'none',
        pointerEvents: fade ? 'none' : 'all',
      }}
    >
      {/* Matrix rain fill */}
      <MatrixRain
        intensity="full"
        className="absolute inset-0"
      />

      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(rgba(118,185,0,0.03) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(118,185,0,0.03) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

      {/* Scanline sweep */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `linear-gradient(to bottom,
          transparent ${scanline}%,
          rgba(118,185,0,0.04) ${scanline + 1}%,
          rgba(118,185,0,0.08) ${scanline + 2}%,
          rgba(118,185,0,0.04) ${scanline + 3}%,
          transparent ${scanline + 4}%)`,
      }} />

      {/* Corner brackets */}
      {[
        { top: 24, left: 24, borderTop: '2px solid #76B900', borderLeft: '2px solid #76B900' },
        { top: 24, right: 24, borderTop: '2px solid #76B900', borderRight: '2px solid #76B900' },
        { bottom: 24, left: 24, borderBottom: '2px solid #76B900', borderLeft: '2px solid #76B900' },
        { bottom: 24, right: 24, borderBottom: '2px solid #76B900', borderRight: '2px solid #76B900' },
      ].map((s, i) => (
        <div key={i} style={{
          position: 'absolute', width: 28, height: 28, ...s,
          opacity: phase >= 1 ? 1 : 0,
          transition: 'opacity 0.3s ease',
          transitionDelay: `${i * 0.04}s`,
        }} />
      ))}

      {/* Main content */}
      <div style={{ position: 'relative', textAlign: 'center', width: 340 }}>

        {/* System header */}
        <div style={{
          fontSize: 10, letterSpacing: '0.25em', color: '#76B900',
          marginBottom: 28, opacity: phase >= 1 ? 1 : 0,
          transition: 'opacity 0.4s ease',
        }}>
          SYS://BOOT &nbsp;|&nbsp; v2.0.4 &nbsp;|&nbsp; SECURE
        </div>

        {/* Glitch wrapper */}
        <div style={{ position: 'relative' }}>
          {/* Glitch layers */}
          {glitch && (
            <>
              <div style={{
                position: 'absolute', top: -2, left: 6, right: 0,
                fontSize: 28, fontWeight: 700, letterSpacing: '0.06em',
                color: '#00ffff', opacity: 0.5, whiteSpace: 'nowrap',
                clipPath: 'inset(30% 0 40% 0)',
              }}>
                LOADING UMAIR'S PORTFOLIO
              </div>
              <div style={{
                position: 'absolute', top: 3, left: -4, right: 0,
                fontSize: 28, fontWeight: 700, letterSpacing: '0.06em',
                color: '#ff0040', opacity: 0.4, whiteSpace: 'nowrap',
                clipPath: 'inset(60% 0 10% 0)',
              }}>
                LOADING UMAIR'S PORTFOLIO
              </div>
            </>
          )}

          {/* Main text */}
          <div style={{
            fontSize: 24, fontWeight: 700, letterSpacing: '0.08em',
            color: '#FFFFFF', marginBottom: 6, whiteSpace: 'nowrap',
            opacity: phase >= 2 ? 1 : 0,
            transform: phase >= 2 ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.4s ease, transform 0.4s ease',
          }}>
            LOADING UMAIR'S
          </div>
          <div style={{
            fontSize: 28, fontWeight: 700, letterSpacing: '0.12em',
            color: '#76B900', marginBottom: 32, whiteSpace: 'nowrap',
            opacity: phase >= 2 ? 1 : 0,
            transform: phase >= 2 ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.4s ease, transform 0.4s ease',
            transitionDelay: '0.08s',
          }}>
            PORTFOLIO
          </div>
        </div>

        {/* Progress bars */}
        <div style={{
          opacity: phase >= 3 ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}>
          {[
            { label: 'PROJECTS', delay: 0 },
            { label: 'SKILLS', delay: 80 },
            { label: 'EXPERIENCE', delay: 160 },
          ].map(({ label, delay }) => (
            <div key={label} style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 9, letterSpacing: '0.2em', color: '#76B900' }}>{label}</span>
                <span style={{ fontSize: 9, color: '#404040' }}>{Math.min(bars, 100)}%</span>
              </div>
              <div style={{
                height: 2, background: '#1A1A1A', position: 'relative', overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute', inset: '0 auto 0 0',
                  width: `${Math.min(bars, 100)}%`,
                  background: `linear-gradient(90deg, #3d6000, #76B900)`,
                  transition: `width 0.02s linear`,
                  transitionDelay: `${delay}ms`,
                }} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom status */}
        <div style={{
          marginTop: 24, fontSize: 9, letterSpacing: '0.2em', color: '#404040',
          opacity: phase >= 3 ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}>
          {bars >= 100 ? (
            <span style={{ color: '#76B900' }}>// READY</span>
          ) : (
            <span>// INITIALIZING...</span>
          )}
        </div>
      </div>
    </div>
  );
}