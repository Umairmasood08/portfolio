import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlay, FiClock, FiUser, FiX, FiMaximize2 } from 'react-icons/fi';

export default function VideoCard({ video, index }) {
  const cardVideoRef = useRef(null);
  const expandedVideoRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // Lock body scroll when expanded
  useEffect(() => {
    document.body.style.overflow = expanded ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [expanded]);

  // Close on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') closeExpanded(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleMouseEnter = () => {
    setHovered(true);
    cardVideoRef.current?.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (cardVideoRef.current) {
      cardVideoRef.current.pause();
      cardVideoRef.current.currentTime = 0;
    }
  };

  const openExpanded = () => {
    setExpanded(true);
    setTimeout(() => {
      expandedVideoRef.current?.play().catch(() => {});
    }, 300);
  };

  const closeExpanded = () => {
    expandedVideoRef.current?.pause();
    setExpanded(false);
  };

  return (
    <>
      {/* ── Card ── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative group"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Green glow outline on hover */}
        <motion.div
          animate={hovered ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute -inset-px rounded-sm pointer-events-none z-10"
          style={{
            boxShadow: '0 0 0 1.5px #76B900, 0 0 30px #76B90044, 0 0 60px #76B90022',
          }}
        />

        <motion.div
          animate={hovered ? { y: -8, scale: 1.02 } : { y: 0, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-sm bg-[#111111] cursor-pointer"
          style={{
            border: hovered ? '1px solid rgba(118,185,0,0.5)' : '1px solid rgba(30,30,30,1)',
            transition: 'border-color 0.3s ease',
          }}
          onClick={openExpanded}
        >
          {/* Video area */}
          <div className="relative w-full aspect-video overflow-hidden bg-[#0A0A0A]">
            {/* Blurred BG layer */}
            <motion.div
              animate={hovered ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 z-0 scale-110"
              style={{ filter: 'blur(20px)', transform: 'scale(1.15)' }}
            >
              <video src={video.src} muted loop playsInline preload="metadata"
                className="w-full h-full object-cover opacity-60" aria-hidden="true" />
            </motion.div>

            {/* Main card video */}
            <video
              ref={cardVideoRef}
              src={video.src}
              poster={video.poster}
              muted loop playsInline preload="metadata"
              className="relative z-10 w-full h-full object-cover"
              style={{ opacity: hovered ? 1 : 0.85 }}
            />

            {/* Dark gradient overlay */}
            <motion.div
              animate={hovered ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 z-20 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent"
            />

            {/* Play / Expand icon */}
            <motion.div
              animate={hovered ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 z-30 flex items-center justify-center"
            >
              <div className="w-12 h-12 rounded-full bg-[#0A0A0A]/70 border border-[#76B900]/40
                              flex items-center justify-center backdrop-blur-sm">
                <FiPlay size={18} className="text-[#76B900] ml-0.5" />
              </div>
            </motion.div>

            {/* Expand hint on hover */}
            <motion.div
              animate={hovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 z-30 flex items-center justify-center"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-sm
                              bg-[#0A0A0A]/80 border border-[#76B900]/40 backdrop-blur-sm">
                <FiMaximize2 size={14} className="text-[#76B900]" />
                <span className="font-mono text-xs text-[#76B900]">Click to expand</span>
              </div>
            </motion.div>

            {/* Playing indicator */}
            <motion.div
              animate={hovered ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute top-3 right-3 z-30 flex items-center gap-1.5
                         px-2 py-1 rounded-sm bg-[#0A0A0A]/80 backdrop-blur-sm border border-[#76B900]/30"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#76B900] animate-pulse" />
              <span className="font-mono text-[10px] text-[#76B900]">PLAYING</span>
            </motion.div>

            {/* Category badge */}
            <div className="absolute top-3 left-3 z-30">
              <span className="font-mono text-[10px] px-2 py-1 rounded-sm
                               bg-[#0A0A0A]/80 backdrop-blur-sm border border-[#76B900]/20 text-[#76B900]">
                {video.category}
              </span>
            </div>

            {/* Green scan line */}
            <motion.div
              animate={hovered ? { opacity: [0, 0.6, 0], y: ['0%', '100%'] } : { opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              className="absolute left-0 right-0 h-px z-30 pointer-events-none"
              style={{ background: 'linear-gradient(90deg, transparent, #76B900, transparent)' }}
            />
          </div>

          {/* Info */}
          <div className="p-5">
            <h3 className="font-bold text-white text-base mb-1 group-hover:text-[#76B900] transition-colors duration-300">
              {video.title}
            </h3>
            <p className="text-sm text-[#606060] leading-relaxed mb-4 line-clamp-2">
              {video.description}
            </p>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-3 text-xs font-mono text-[#606060]">
                <span className="flex items-center gap-1">
                  <FiUser size={11} className="text-[#76B900]" />{video.client}
                </span>
                <span className="flex items-center gap-1">
                  <FiClock size={11} className="text-[#76B900]" />{video.duration}
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#404040]">{video.year}</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* ── Expanded Fullscreen Modal ── */}
      <AnimatePresence>
        {expanded && (
          <>
            {/* Liquid glass backdrop — blurs the website behind */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={closeExpanded}
              className="fixed inset-0 z-[100]"
              style={{
                backdropFilter: 'blur(24px) saturate(1.4) brightness(0.45)',
                WebkitBackdropFilter: 'blur(24px) saturate(1.4) brightness(0.45)',
                background: 'rgba(10, 10, 10, 0.55)',
              }}
            />

            {/* Floating video panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="fixed z-[101] inset-0 flex items-center justify-center p-4 md:p-10 pointer-events-none"
            >
              <div
                className="relative w-full max-w-5xl pointer-events-auto rounded-sm overflow-hidden"
                style={{
                  boxShadow: '0 0 0 1.5px #76B900, 0 0 60px #76B90055, 0 30px 80px rgba(0,0,0,0.8)',
                  background: 'rgba(10,10,10,0.7)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                {/* Top bar */}
                <div className="flex items-center justify-between px-5 py-3 border-b border-[#76B900]/20 bg-[#0D0D0D]/80">
                  <div>
                    <span className="font-bold text-white text-sm">{video.title}</span>
                    <span className="ml-3 font-mono text-xs text-[#76B900] bg-[#76B900]/10 px-2 py-0.5 rounded-sm">
                      {video.category}
                    </span>
                  </div>
                  <button
                    onClick={closeExpanded}
                    className="w-8 h-8 flex items-center justify-center rounded-sm
                               border border-[#1E1E1E] text-[#606060]
                               hover:border-[#76B900]/50 hover:text-[#76B900]
                               transition-all duration-200"
                  >
                    <FiX size={16} />
                  </button>
                </div>

                {/* Video */}
                <div className="relative w-full aspect-video bg-[#0A0A0A]">
                  {/* Blurred glow background */}
                  <div
                    className="absolute inset-0 scale-110 opacity-30 pointer-events-none"
                    style={{ filter: 'blur(30px)' }}
                    aria-hidden="true"
                  >
                    <video src={video.src} muted loop playsInline
                      className="w-full h-full object-cover" />
                  </div>

                  {/* Main expanded video */}
                  <video
                    ref={expandedVideoRef}
                    src={video.src}
                    poster={video.poster}
                    loop
                    playsInline
                    controls
                    className="relative z-10 w-full h-full object-contain"
                  />

                  {/* Green corner accents */}
                  {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos) => (
                    <div key={pos} className={`absolute ${pos} w-5 h-5 z-20 pointer-events-none`}
                      style={{
                        borderTop: pos.includes('top') ? '2px solid #76B900' : 'none',
                        borderBottom: pos.includes('bottom') ? '2px solid #76B900' : 'none',
                        borderLeft: pos.includes('left') ? '2px solid #76B900' : 'none',
                        borderRight: pos.includes('right') ? '2px solid #76B900' : 'none',
                      }}
                    />
                  ))}
                </div>

                {/* Bottom info */}
                <div className="px-5 py-4 bg-[#0D0D0D]/80 border-t border-[#76B900]/10 flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-4 text-xs font-mono text-[#606060]">
                    <span className="flex items-center gap-1.5">
                      <FiUser size={11} className="text-[#76B900]" />{video.client}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <FiClock size={11} className="text-[#76B900]" />{video.duration}
                    </span>
                    <span className="text-[#404040]">{video.year}</span>
                  </div>
                  <p className="text-xs text-[#606060] max-w-md">{video.description}</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
