import { motion } from 'framer-motion';
import { FiCode, FiShield, FiLayout, FiZap } from 'react-icons/fi';
import SectionHeader from '../components/SectionHeader';
import { personal } from '../data/portfolio';
import { useScrollAnimation, fadeUpVariants, staggerContainerVariants, cardVariants } from '../hooks/useScrollAnimation';

const traits = [
  {
    icon: FiCode,
    title: 'Full-Stack Dev',
    desc: 'From APIs to pixel-perfect UIs — I build end-to-end.',
  },
  {
    icon: FiShield,
    title: 'Security-Minded',
    desc: 'Every app I build is designed with security-first thinking.',
  },
  {
    icon: FiLayout,
    title: 'UI/UX Focused',
    desc: 'Clean, intuitive interfaces that users actually enjoy.',
  },
  {
    icon: FiZap,
    title: 'Fast Learner',
    desc: 'New tools, new domains — I ramp up in days, not months.',
  },
];

export default function AboutSection() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="about" className="py-28 relative">
      <div className="section-container">
        <SectionHeader
          label="// who i am"
          title="About Me"
          align="left"
        />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Bio text */}
          <motion.div
            ref={ref}
            variants={staggerContainerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="space-y-5"
          >
            <motion.p
              variants={fadeUpVariants}
              className="text-[#A0A0A0] leading-relaxed text-base"
            >
              {personal.bio}
            </motion.p>
            <motion.p
              variants={fadeUpVariants}
              className="text-[#A0A0A0] leading-relaxed text-base"
            >
              {personal.bioExtended}
            </motion.p>
            <motion.p
              variants={fadeUpVariants}
              className="text-[#A0A0A0] leading-relaxed text-base"
            >
              When I'm not building, I'm sharpening my edge in CTF competitions, exploring the 
              latest security research, or contributing to open-source projects.
            </motion.p>

            <motion.div variants={fadeUpVariants} className="pt-4">
              <a href={personal.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-block">
                Download Resume
              </a>
            </motion.div>
          </motion.div>

          {/* Right — Traits grid */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {traits.map((trait) => (
              <motion.div
                key={trait.title}
                variants={cardVariants}
                whileHover={{ scale: 1.02, borderColor: 'rgba(118,185,0,0.35)' }}
                className="glass-card p-6 rounded-sm cursor-default group transition-all duration-300
                           hover:shadow-nvidia-sm"
              >
                <div className="w-10 h-10 mb-4 flex items-center justify-center 
                                bg-[#76B900]/10 border border-[#76B900]/20 rounded-sm
                                group-hover:bg-[#76B900]/20 transition-colors">
                  <trait.icon size={20} className="text-[#76B900]" />
                </div>
                <h3 className="font-semibold text-white mb-2">{trait.title}</h3>
                <p className="text-sm text-[#A0A0A0] leading-relaxed">{trait.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Terminal block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 glass-card rounded-sm overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1E1E1E] bg-[#0D0D0D]">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
            <span className="w-3 h-3 rounded-full bg-[#28C840]" />
            <span className="ml-3 font-mono text-xs text-[#606060]">about.sh</span>
          </div>
          <div className="p-6 font-mono text-sm space-y-2">
            <p><span className="text-[#76B900]">$ </span><span className="text-[#A0A0A0]">whoami</span></p>
            <p className="text-white pl-4">{personal.name} — {personal.role}</p>
            <p className="mt-2"><span className="text-[#76B900]">$ </span><span className="text-[#A0A0A0]">cat interests.txt</span></p>
            <p className="text-white pl-4">["Web Development", "Cybersecurity", "UI/UX", "Open Source", "AI/ML"]</p>
            <p className="mt-2"><span className="text-[#76B900]">$ </span><span className="text-[#A0A0A0]">echo $LOCATION</span></p>
            <p className="text-white pl-4">{personal.location}</p>
            <p className="mt-2"><span className="text-[#76B900]">$ </span>
              <span className="text-[#A0A0A0]">curl status.api/availability</span>
            </p>
            <p className="text-white pl-4">
              {personal.availableForWork
                ? '{ "status": "open", "message": "Ready for new opportunities" }'
                : '{ "status": "busy", "message": "Currently employed" }'}
            </p>
            <p className="mt-2 flex items-center gap-1">
              <span className="text-[#76B900]">$ </span>
              <span className="w-2 h-4 bg-[#76B900] animate-pulse inline-block" />
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
