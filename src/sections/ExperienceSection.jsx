import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { experience } from '../data/portfolio';

const typeColors = {
  Internship: '#76B900',
  Freelance: '#8FD000',
  Leadership: '#5A8A00',
  Education: '#4A7A00',
};

const typeBadgeColors = {
  Internship: 'bg-[#76B900]/15 text-[#76B900] border-[#76B900]/25',
  Freelance: 'bg-[#8FD000]/15 text-[#8FD000] border-[#8FD000]/25',
  Leadership: 'bg-[#5A8A00]/15 text-[#5A8A00] border-[#5A8A00]/25',
  Education: 'bg-[#4A7A00]/15 text-[#4A7A00] border-[#4A7A00]/25',
};

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-28 relative">
      <div
        className="absolute right-0 bottom-1/4 w-[400px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(118,185,0,0.04) 0%, transparent 70%)' }}
      />

      <div className="section-container relative">
        <SectionHeader
          label="// my journey"
          title="Experience"
          align="left"
        />

        <div className="relative">
          {/* Timeline vertical line */}
          <div
            className="absolute left-0 md:left-[180px] top-0 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, transparent, #76B900, #76B90030, transparent)' }}
          />

          <div className="space-y-12">
            {experience.map((item, i) => (
              <TimelineItem key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index }) {
  const dotColor = typeColors[item.type] || '#76B900';

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative grid md:grid-cols-[180px_1fr] gap-0 md:gap-10"
    >
      {/* Date (left column on desktop) */}
      <div className="hidden md:flex flex-col items-end pr-10 pt-1">
        <span className="font-mono text-xs text-[#606060] text-right leading-relaxed">
          {item.duration}
        </span>
      </div>

      {/* Dot */}
      <div
        className="absolute left-0 md:left-[180px] top-1.5 w-3 h-3 rounded-full -translate-x-1.5 z-10"
        style={{
          backgroundColor: dotColor,
          boxShadow: `0 0 8px ${dotColor}88`,
        }}
      />

      {/* Content */}
      <motion.div
        whileHover={{ x: 4 }}
        transition={{ duration: 0.2 }}
        className="ml-8 md:ml-0 glass-card rounded-sm p-6 hover:border-[#76B900]/25 
                   transition-all duration-300 hover:shadow-nvidia-sm group"
      >
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="font-bold text-white text-base group-hover:text-[#76B900] transition-colors">
              {item.role}
            </h3>
            <p className="font-mono text-sm text-[#76B900] mt-0.5">{item.company}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`font-mono text-xs px-2 py-0.5 border rounded-sm ${typeBadgeColors[item.type] || 'bg-[#1E1E1E] text-[#A0A0A0] border-[#1E1E1E]'}`}
            >
              {item.type}
            </span>
            {/* Mobile date */}
            <span className="md:hidden font-mono text-xs text-[#606060]">
              {item.duration}
            </span>
          </div>
        </div>

        <p className="text-sm text-[#A0A0A0] leading-relaxed mb-4">
          {item.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
