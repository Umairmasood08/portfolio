import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';
import { personal, social } from '../data/portfolio';
import { scrollTo } from '../utils/scroll';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#1E1E1E] py-10">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <button onClick={() => scrollTo('hero', 0)} className="cursor-pointer bg-transparent border-0 outline-none">
            <span className="font-mono text-sm font-bold">
              <span className="text-[#76B900]">{'<'}</span>
              <span className="text-white">{personal.firstName || 'Dev'}</span>
              <span className="text-[#76B900]">{'/>'}</span>
            </span>
          </button>
          <p className="font-mono text-xs text-[#606060] text-center">
            <span className="text-[#76B900]">©</span> {year} {personal.name}
            {' · '}Built with React + Framer Motion
          </p>
          <div className="flex items-center gap-4">
            {[
              { href: social.github, Icon: FiGithub },
              { href: social.linkedin, Icon: FiLinkedin },
              { href: social.instagram, Icon: FiInstagram },
            ].map(({ href, Icon }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                 className="text-[#606060] hover:text-[#76B900] transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}