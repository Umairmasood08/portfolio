import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiFilm } from 'react-icons/fi';
import VideoCarousel from '../components/VideoCarousel';
import { videos, videoCategories } from '../data/videos';
import { personal } from '../data/portfolio';

export default function CreativePage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = videos.filter(
    (v) => activeFilter === 'All' || v.category === activeFilter
  );

  return (
    <div className="relative min-h-screen bg-[#0A0A0A]">
      {/* Navbar-style top bar */}
      <div className="sticky top-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-[#76B900]/10">
        <div className="section-container flex items-center justify-between h-16">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 font-mono text-sm text-[#A0A0A0] 
                       hover:text-[#76B900] transition-colors group"
          >
            <FiArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform duration-200"
            />
            Back to Portfolio
          </button>

          <span className="font-mono text-sm font-bold">
            <span className="text-[#76B900]">{'<'}</span>
            <span className="text-white">{personal.firstName}</span>
            <span className="text-[#76B900]">{'/>'}</span>
          </span>

          <div className="flex items-center gap-2 font-mono text-xs text-[#606060]">
            <FiFilm size={14} className="text-[#76B900]" />
            {videos.length} videos
          </div>
        </div>
      </div>

      {/* ── Full-bleed video hero: header + stats + filters live on top ── */}
      <section className="relative overflow-hidden min-h-[60vh] flex flex-col justify-center">
        <video
          src="/videos/taha_kiani_sensational.mp4"
          autoPlay muted loop playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <div
          className="absolute inset-0 z-[1]"
          style={{ background: 'linear-gradient(180deg, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.75) 55%, #0A0A0A 100%)' }}
        />
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none z-[1]" />

        <div className="section-container py-12 relative z-10">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14"
          >
            <span className="font-mono text-[#76B900] text-xs tracking-[0.3em] uppercase mb-3 block">
              // creative work
            </span>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-5 leading-tight">
              Creative <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-[#A0A0A0] text-base md:text-lg max-w-2xl leading-relaxed">
              10+ years of crafting high-impact video content — from luxury brand campaigns to 
              viral social reels. Scroll the reel below and pick what plays. Every frame, intentional.
            </p>
            <div className="mt-5 h-px bg-gradient-to-r from-[#76B900] to-transparent w-24" />
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="grid grid-cols-3 gap-4 mb-12 max-w-lg"
          >
            {[
              { value: '100+', label: 'Global Clients' },
              { value: '10+', label: 'Years Experience' },
              { value: `${videos.length}`, label: 'Videos Here' },
            ].map((s) => (
              <div key={s.label} className="glass-card rounded-sm p-4 text-center">
                <div className="text-2xl font-black text-gradient">{s.value}</div>
                <div className="font-mono text-[10px] text-[#606060] mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {videoCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-1.5 font-mono text-xs rounded-sm border transition-all duration-200
                  ${activeFilter === cat
                    ? 'bg-[#76B900] text-black border-[#76B900] shadow-[0_0_10px_#76B90044]'
                    : 'text-[#A0A0A0] border-[#1E1E1E] hover:border-[#76B900]/40 hover:text-[#76B900]'
                  }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Scrollable video reel — center card auto-plays ── */}
      <div className="section-container py-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="font-mono text-[#76B900] text-xs tracking-[0.3em] uppercase mb-3 block">
            // the reel
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Projects I've worked on
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {filtered.length > 0 ? (
              <VideoCarousel videos={filtered} />
            ) : (
              <div className="py-24 text-center">
                <FiFilm size={40} className="text-[#1E1E1E] mx-auto mb-4" />
                <p className="font-mono text-sm text-[#404040]">No videos in this category yet.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}