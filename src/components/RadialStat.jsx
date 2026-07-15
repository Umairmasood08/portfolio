import { motion } from 'framer-motion';

// Animated radial progress ring for a value/max ratio.
export default function RadialStat({ value, max, label, sublabel }) {
  const pct = Math.min(100, (value / max) * 100);
  const r = 68;
  const circ = 2 * Math.PI * r;

  return (
    <div className="glass-card rounded-sm p-8 flex flex-col items-center justify-center text-center h-full">
      <svg width="180" height="180" viewBox="0 0 180 180">
        <circle cx="90" cy="90" r={r} fill="none" stroke="#1E1E1E" strokeWidth="12" />
        <motion.circle
          cx="90" cy="90" r={r} fill="none" stroke="#76B900" strokeWidth="12" strokeLinecap="round"
          style={{ filter: 'drop-shadow(0 0 6px rgba(118,185,0,0.6))' }}
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          whileInView={{ strokeDashoffset: circ - (circ * pct) / 100 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          transform="rotate(-90 90 90)"
        />
        <text x="90" y="85" textAnchor="middle" className="fill-white" style={{ fontSize: 28, fontWeight: 800 }}>
          {pct.toFixed(1)}%
        </text>
        <text x="90" y="106" textAnchor="middle" className="fill-[#606060]" style={{ fontSize: 11, fontFamily: 'monospace' }}>
          {sublabel}
        </text>
      </svg>
      <p className="font-mono text-xs text-[#76B900] mt-4 uppercase tracking-wider">{label}</p>
    </div>
  );
}