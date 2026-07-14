import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiInstagram, FiArrowDown, FiMapPin, FiBookOpen, FiBriefcase, FiCheckCircle } from 'react-icons/fi';
import { personal, social, stats } from '../data/portfolio';
import { scrollTo } from '../utils/scroll';
import MatrixRain from '../components/MatrixRain';

const sequence = [];
personal.taglines.forEach((t) => { sequence.push(t, 2000); });

// ── Spinning dashed border SVG ────────────────────────────
function SpinningBorder({ size = 300 }) {
  const r = size / 2 - 6;
  const circ = 2 * Math.PI * r;
  const center = size / 2;
  return (
    <>
      <style>{`
        @keyframes spin-cw  { from { transform: rotate(0deg);   } to { transform: rotate(360deg);  } }
        @keyframes spin-ccw { from { transform: rotate(0deg);   } to { transform: rotate(-360deg); } }
        .arc-cw  { transform-origin: ${center}px ${center}px; animation: spin-cw  8s linear infinite; }
        .arc-ccw { transform-origin: ${center}px ${center}px; animation: spin-ccw 5s linear infinite; }
      `}</style>
      <svg
        width={size} height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 2 }}
      >
        {/* Static ring */}
        <circle cx={center} cy={center} r={r}
          fill="none" stroke="rgba(118,185,0,0.15)" strokeWidth="1" />
        {/* Spinning arc CW */}
        <circle className="arc-cw"
          cx={center} cy={center} r={r}
          fill="none" stroke="#76B900" strokeWidth="1.5"
          strokeDasharray={`${circ * 0.25} ${circ * 0.75}`}
          strokeLinecap="round" />
        {/* Spinning arc CCW */}
        <circle className="arc-ccw"
          cx={center} cy={center} r={r - 8}
          fill="none" stroke="rgba(118,185,0,0.4)" strokeWidth="1"
          strokeDasharray={`${circ * 0.08} ${circ * 0.92}`}
          strokeLinecap="round" />
      </svg>
    </>
  );
}

// ── Corner bracket accent ────────────────────────────────
function CornerBrackets() {
  const s = 'absolute w-4 h-4 border-[#76B900]';
  return (
    <>
      <div className={`${s} top-0 left-0 border-t-2 border-l-2`} style={{ zIndex: 3 }} />
      <div className={`${s} top-0 right-0 border-t-2 border-r-2`} style={{ zIndex: 3 }} />
      <div className={`${s} bottom-0 left-0 border-b-2 border-l-2`} style={{ zIndex: 3 }} />
      <div className={`${s} bottom-0 right-0 border-b-2 border-r-2`} style={{ zIndex: 3 }} />
    </>
  );
}

export default function HeroSection({ start = true }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      <MatrixRain
        intensity="subtle"
        className="absolute inset-0 pointer-events-none opacity-25"
      />
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(118,185,0,0.07) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(118,185,0,0.04) 0%, transparent 70%)', filter: 'blur(60px)' }} />

      {start && (
      <>
      <div className="section-container relative z-10 pt-28 pb-20">

        {/* ── Two-column layout ── */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-16">

          {/* LEFT — Text content */}
          <div className="flex-1 max-w-2xl">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 , scale: 0.85 }}
              animate={{ opacity: 1, x: 0 , scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-8 px-3 py-1.5
                         border border-[#76B900]/25 bg-[#76B900]/5 rounded-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#76B900] animate-pulse" />
              <span className="font-mono text-xs text-[#76B900] tracking-wider">
                Available for opportunities
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 , scale: 0.85 }} animate={{ opacity: 1, y: 0 , scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-mono text-[#76B900] text-base mb-3"
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 , scale: 0.85 }} animate={{ opacity: 1, y: 0 , scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-none mb-4"
            >
              <span className="text-white">{personal.name}</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 , scale: 0.85 }} animate={{ opacity: 1, y: 0 , scale: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-xl sm:text-2xl md:text-3xl font-bold text-[#A0A0A0] mb-8 h-10 flex items-center"
            >
              <span className="text-[#76B900] mr-2">{'>'}</span>
              <TypeAnimation sequence={sequence} wrapper="span" speed={50} repeat={Infinity} className="text-white" />
              <span className="text-[#76B900] animate-pulse ml-1">_</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 , scale: 0.85 }} animate={{ opacity: 1, y: 0 , scale: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-[#A0A0A0] text-base leading-relaxed mb-10"
            >
              {personal.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 , scale: 0.85 }} animate={{ opacity: 1, y: 0 , scale: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <button onClick={() => scrollTo('projects')} className="btn-primary">View Projects</button>
              <button onClick={() => scrollTo('contact')} className="btn-outline">Get In Touch</button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 , scale: 0.85 }} animate={{ opacity: 1 , scale: 1 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="flex items-center gap-5 flex-wrap"
            >
              {[
                { href: social.github, Icon: FiGithub, label: 'GitHub' },
                { href: social.linkedin, Icon: FiLinkedin, label: 'LinkedIn' },
                { href: social.instagram, Icon: FiInstagram, label: 'Instagram' },
              ].map(({ href, Icon, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                   className="w-10 h-10 flex items-center justify-center border border-[#1E1E1E] text-[#606060]
                              hover:border-[#76B900]/50 hover:text-[#76B900] hover:shadow-[0_0_12px_#76B90033]
                              transition-all duration-300 rounded-sm">
                  <Icon size={18} />
                </a>
              ))}
              <div className="h-px w-16 bg-[#1E1E1E]" />
              <a href={`mailto:${social.email}`}
                 className="font-mono text-xs text-[#606060] hover:text-[#76B900] transition-colors">
                {social.email}
              </a>
            </motion.div>
          </div>

          {/* RIGHT — Profile picture + info card */}
          <motion.div
            initial={{ opacity: 0, x: 60 , scale: 0.85 }}
            animate={{ opacity: 1, x: 0 , scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex-shrink-0 flex flex-col items-center gap-5"
          >
            {/* Profile picture with animated border */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex items-center justify-center"
              style={{ width: 300, height: 300 }}
            >
              {/* Outer glow ring */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, rgba(118,185,0,0.12) 0%, transparent 70%)',
                  filter: 'blur(15px)',
                  zIndex: 0,
                }}
              />

              {/* Spinning SVG border */}
              <SpinningBorder size={300} />

              {/* Picture frame */}
              <div
                className="relative overflow-hidden"
                style={{
                  width: 240,
                  height: 240,
                  borderRadius: '4px',
                  border: '1.5px solid rgba(118,185,0,0.4)',
                  boxShadow: '0 0 0 1px rgba(118,185,0,0.1), 0 0 30px rgba(118,185,0,0.15)',
                  zIndex: 1,
                }}
              >
                <CornerBrackets />

                {/* ── REPLACE src BELOW WITH YOUR PHOTO ── */}
                {/* Place your photo at: public/images/profile.jpg  */}
                <img
                  src="/images/profile.JPG"
                  alt="Umair Masood"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback placeholder if image not found
                    e.target.style.display = 'none';
                    e.target.parentNode.style.background = 'linear-gradient(135deg, #111 0%, #1a1a1a 100%)';
                  }}
                />

                {/* Placeholder shown until photo is added */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center bg-[#111] z-0"
                  style={{ display: 'none' }}
                  id="photo-placeholder"
                >
                  <span className="font-mono text-[#76B900] text-4xl font-black mb-2">UM</span>
                  <span className="font-mono text-[10px] text-[#404040] tracking-widest">ADD PHOTO</span>
                  <span className="font-mono text-[9px] text-[#303030] mt-1">public/images/profile.jpg</span>
                </div>

                {/* Scan line overlay */}
                <motion.div
                  animate={{ y: ['0%', '100%', '0%'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-0 right-0 h-16 pointer-events-none z-10"
                  style={{
                    background: 'linear-gradient(to bottom, transparent, rgba(118,185,0,0.04), transparent)',
                  }}
                />

                {/* Bottom gradient */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none z-10"
                  style={{ background: 'linear-gradient(to top, rgba(10,10,10,0.5), transparent)' }}
                />
              </div>

              {/* Dot accents around the circle */}
              {[0, 90, 180, 270].map((deg) => (
                <motion.div
                  key={deg}
                  className="absolute w-1.5 h-1.5 rounded-full bg-[#76B900]"
                  style={{
                    top: '50%', left: '50%',
                    transform: `rotate(${deg}deg) translateX(148px) translateY(-50%)`,
                    transformOrigin: '0 0',
                    boxShadow: '0 0 6px #76B900',
                    zIndex: 3,
                  }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: deg / 360 * 2 }}
                />
              ))}
            </motion.div>

            {/* ── Info Card below photo ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 , scale: 0.85 }}
              animate={{ opacity: 1, y: 0 , scale: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="w-full max-w-[300px] glass-card rounded-sm overflow-hidden"
              style={{ border: '1px solid rgba(118,185,0,0.2)' }}
            >
              {/* Card header */}
              <div className="px-4 py-2.5 bg-[#0D0D0D] border-b border-[#76B900]/10 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#76B900] animate-pulse" />
                <span className="font-mono text-[10px] text-[#76B900] tracking-widest uppercase">Profile Info</span>
              </div>

              {/* Info rows */}
              <div className="px-4 py-4 space-y-3">
                {[
                  {
                    Icon: FiMapPin,
                    label: 'Address',
                    value: 'Islamabad, PK / Doha, QA',
                  },
                  {
                    Icon: FiBookOpen,
                    label: 'Current CGPA',
                    value: '2.8 / 4.0',
                  },
                  {
                    Icon: FiCheckCircle,
                    label: 'Available for Work',
                    value: 'Yes',
                    valueColor: '#76B900',
                  },
                  {
                    Icon: FiBriefcase,
                    label: 'Employment',
                    value: 'Self-Employed',
                    valueColor: '#76B900',
                  },
                ].map(({ Icon, label, value, valueColor }) => (
                  <div key={label} className="flex items-start gap-3 group">
                    <div className="w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={13} className="text-[#76B900]" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[9px] text-[#404040] uppercase tracking-widest mb-0.5">
                        {label}
                      </div>
                      <div
                        className="font-mono text-xs font-semibold truncate"
                        style={{ color: valueColor || '#A0A0A0' }}
                      >
                        {value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Card footer */}
              <div className="px-4 py-2.5 border-t border-[#76B900]/10 bg-[#0D0D0D]/50">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] text-[#404040]">6th Semester — SE</span>
                  <span className="font-mono text-[9px] text-[#76B900]">● ACTIVE</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 , scale: 0.85 }} animate={{ opacity: 1, y: 0 , scale: 1 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-20 pt-10 border-t border-[#1E1E1E] grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="group">
              <div className="text-3xl md:text-4xl font-black text-gradient mb-1">{stat.value}</div>
              <div className="font-mono text-xs text-[#606060] tracking-wide group-hover:text-[#76B900] transition-colors">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 , scale: 0.85 }} animate={{ opacity: 1 , scale: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        onClick={() => scrollTo('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-transparent border-0 outline-none cursor-pointer"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="text-[#76B900]/50 hover:text-[#76B900] transition-colors"
        >
          <FiArrowDown size={20} />
        </motion.div>
      </motion.button>
      </>
      )}
    </section>
  );
}