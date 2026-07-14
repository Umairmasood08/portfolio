import { motion } from 'framer-motion';
import {
  SiReact, SiNextdotjs, SiTailwindcss, SiHtml5,
  SiNodedotjs, SiMongodb, SiPostgresql,
  SiGit, SiDocker, SiFigma,
  SiPython, SiJavascript, SiTypescript
} from 'react-icons/si';
import {
  FiCpu, FiTerminal, FiMonitor, FiCode, FiServer,
  FiDatabase, FiFilm, FiLayout, FiGitMerge, FiWifi
} from 'react-icons/fi';
import SectionHeader from '../components/SectionHeader';
import { skills } from '../data/portfolio';
import { staggerContainerVariants, cardVariants } from '../hooks/useScrollAnimation';

const iconMap = {
  SiReact, SiNextdotjs, SiTailwindcss, SiHtml5,
  SiNodedotjs, SiMongodb, SiPostgresql,
  SiGit, SiDocker, SiFigma,
  SiPython, SiJavascript, SiTypescript,
  FiCpu, FiTerminal, FiMonitor, FiCode, FiServer,
  FiDatabase, FiFilm, FiLayout, FiGitMerge, FiWifi,
};

const categories = [
  { key: 'frameworksCore', label: 'Frameworks & Core Tech', emoji: '🖥️' },
  { key: 'systemsAI', label: 'Systems & AI', emoji: '🧠' },
  { key: 'creativeDesign', label: 'Creative & Tools', emoji: '🎨' },
];

function SkillBar({ name, level, delay }) {
  return (
    <div className="group">
      <div className="flex justify-between mb-2">
        <span className="font-mono text-sm text-[#A0A0A0] group-hover:text-white transition-colors">
          {name}
        </span>
        <span className="font-mono text-xs text-[#76B900]">{level}%</span>
      </div>
      <div className="h-1 bg-[#1E1E1E] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #76B900 0%, #8FD000 100%)',
            boxShadow: '0 0 8px rgba(118,185,0,0.5)',
          }}
        />
      </div>
    </div>
  );
}

function SkillIcon({ name, iconKey }) {
  const Icon = iconMap[iconKey] || FiCode;
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.08, y: -4 }}
      className="glass-card p-4 rounded-sm flex flex-col items-center gap-2 group
                 cursor-default transition-all duration-300 hover:shadow-[0_0_10px_#76B90044]
                 hover:border-[#76B900]/30"
    >
      <Icon size={28} className="text-[#606060] group-hover:text-[#76B900] transition-colors duration-300" />
      <span className="font-mono text-xs text-[#606060] group-hover:text-[#A0A0A0] text-center transition-colors leading-tight">
        {name}
      </span>
    </motion.div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="py-28 relative">
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(118,185,0,0.04) 0%, transparent 70%)' }}
      />
      <div className="section-container relative">
        <SectionHeader
          label="// what i use"
          title="Skills & Stack"
          subtitle="Languages, frameworks, and tools I work with — from full-stack web to hardware and AI."
        />

        {/* Language Bars */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-sm p-8 mb-12"
        >
          <h3 className="font-mono text-sm text-[#76B900] tracking-wider mb-8 uppercase">
            Language Proficiency
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.languages.map((lang, i) => (
              <SkillBar key={lang.name} {...lang} delay={i} />
            ))}
          </div>
        </motion.div>

        {/* Tech Grids */}
        <div className="space-y-10">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-base">{cat.emoji}</span>
                <h3 className="font-mono text-sm text-[#76B900] tracking-wider uppercase">
                  {cat.label}
                </h3>
                <div className="flex-1 h-px bg-[#1E1E1E]" />
              </div>
              <motion.div
                variants={staggerContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3"
              >
                {(skills[cat.key] || []).map((skill) => (
                  <SkillIcon key={skill.name} name={skill.name} iconKey={skill.icon} />
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
