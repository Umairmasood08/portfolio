import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { personal } from '../data/portfolio';
import { scrollTo } from '../utils/scroll';

const navLinks = [
  { label: 'About', id: 'about', type: 'scroll' },
  { label: 'Skills', id: 'skills', type: 'scroll' },
  { label: 'Projects', id: 'projects', type: 'scroll' },
  { label: 'Creative', to: '/creative', type: 'route' },
  { label: 'Experience', id: 'experience', type: 'scroll' },
  { label: 'Contact', id: 'contact', type: 'scroll' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-[#76B900]/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container flex items-center justify-between h-16">
        {/* Logo */}
        <button onClick={() => scrollTo('hero', 0)} className="cursor-pointer bg-transparent border-0 outline-none">
          <span className="font-mono text-lg font-bold">
            <span className="text-[#76B900]">{'<'}</span>
            <span className="text-white">{personal.firstName || 'Dev'}</span>
            <span className="text-[#76B900]">{'/>'}</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.type === 'route' ? (
              <Link
                key={link.to}
                to={link.to}
                className="font-mono text-sm text-[#A0A0A0] hover:text-[#76B900] 
                           transition-colors duration-200 cursor-pointer relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#76B900] 
                                 group-hover:w-full transition-all duration-300" />
              </Link>
            ) : (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="font-mono text-sm text-[#A0A0A0] hover:text-[#76B900] 
                           transition-colors duration-200 cursor-pointer relative group
                           bg-transparent border-0 outline-none"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#76B900] 
                                 group-hover:w-full transition-all duration-300" />
              </button>
            )
          )}
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-xs py-2 px-4"
          >
            Resume
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-[#76B900] p-1 bg-transparent border-0 outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0D0D0D]/98 backdrop-blur-xl border-t border-[#76B900]/10 overflow-hidden"
          >
            <div className="section-container py-6 flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.type === 'route' ? link.to : link.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  {link.type === 'route' ? (
                    <Link
                      to={link.to}
                      onClick={() => setMenuOpen(false)}
                      className="font-mono text-base text-[#A0A0A0] hover:text-[#76B900] 
                                 transition-colors cursor-pointer block"
                    >
                      <span className="text-[#76B900] mr-2 text-sm">{'>'}</span>
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      onClick={() => { scrollTo(link.id); setMenuOpen(false); }}
                      className="font-mono text-base text-[#A0A0A0] hover:text-[#76B900] 
                                 transition-colors cursor-pointer block bg-transparent border-0 outline-none"
                    >
                      <span className="text-[#76B900] mr-2 text-sm">{'>'}</span>
                      {link.label}
                    </button>
                  )}
                </motion.div>
              ))}
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-xs py-2 px-4 w-fit"
                onClick={() => setMenuOpen(false)}
              >
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
