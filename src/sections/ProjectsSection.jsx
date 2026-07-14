import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiStar, FiFilm, FiPlay, FiArrowRight } from 'react-icons/fi';
import SectionHeader from '../components/SectionHeader';
import { projects } from '../data/portfolio';
import { staggerContainerVariants, cardVariants } from '../hooks/useScrollAnimation';

const categories = ['All', 'Full-Stack Web', 'AI & Data', 'Systems & IoT'];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = projects.filter(
    (p) => activeFilter === 'All' || p.category === activeFilter
  );

  return (
    <section id="projects" className="py-28 relative">
      <div
        className="absolute left-0 top-1/3 w-[400px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(118,185,0,0.04) 0%, transparent 70%)' }}
      />

      <div className="section-container relative">
        <SectionHeader
          label="// what i've built"
          title="Projects"
          subtitle="A selection of things I've built — from security tools to web applications."
        />

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-1.5 font-mono text-xs rounded-sm border transition-all duration-200
                ${activeFilter === cat
                  ? 'bg-[#76B900] text-black border-[#76B900] shadow-nvidia-sm'
                  : 'text-[#A0A0A0] border-[#1E1E1E] hover:border-[#76B900]/40 hover:text-[#76B900]'
                }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Creative Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 glass-card rounded-sm p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center bg-[#76B900]/10 border border-[#76B900]/20 rounded-sm shrink-0">
              <FiFilm size={22} className="text-[#76B900]" />
            </div>
            <div>
              <h3 className="font-bold text-white mb-1">Creative Projects</h3>
              <p className="text-sm text-[#A0A0A0]">10+ years of video editing — brand ads, reels, motion graphics & more.</p>
            </div>
          </div>
          <a
            href="/creative"
            className="btn-primary whitespace-nowrap flex items-center gap-2 shrink-0"
          >
            <FiPlay size={14} />
            View Creative Work
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const navigate = useNavigate();

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, scale: 1.01 }}
      onClick={() => navigate(`/projects/${project.slug}`)}
      className="glass-card rounded-sm overflow-hidden group cursor-pointer
                 transition-all duration-300 hover:shadow-nvidia hover:border-[#76B900]/25
                 flex flex-col"
    >
      {/* Card top gradient bar */}
      <div
        className={`h-px bg-gradient-to-r ${project.gradient || 'from-[#76B900]/20 to-transparent'}`}
      />

      <div className="p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            {project.featured && (
              <FiStar size={12} className="text-[#76B900]" />
            )}
            <span className="font-mono text-xs text-[#76B900] bg-[#76B900]/10 px-2 py-0.5 rounded-sm">
              {project.category}
            </span>
          </div>
          <div className="flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-[#606060] hover:text-[#76B900] transition-colors"
                aria-label="GitHub"
              >
                <FiGithub size={17} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-[#606060] hover:text-[#76B900] transition-colors"
                aria-label="Live demo"
              >
                <FiExternalLink size={17} />
              </a>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#76B900] transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-[#A0A0A0] leading-relaxed mb-6 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-auto mb-4">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>

        {/* View Details hint */}
        <div className="flex items-center gap-1.5 text-[#76B900]/60 group-hover:text-[#76B900] transition-colors mt-auto pt-3 border-t border-[#1E1E1E]">
          <span className="font-mono text-xs">view details</span>
          <FiArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}
