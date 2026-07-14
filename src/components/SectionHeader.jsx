import { motion } from 'framer-motion';

export default function SectionHeader({ label, title, subtitle, align = 'center' }) {
  const alignClass = {
    center: 'text-center items-center',
    left: 'text-left items-start',
  }[align];

  return (
    <div className={`flex flex-col ${alignClass} mb-16`}>
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="section-label"
      >
        {label}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="section-title"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 text-[#A0A0A0] max-w-xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className={`mt-5 h-px bg-gradient-to-r from-[#76B900] to-transparent w-24 ${align === 'center' ? 'mx-auto' : ''}`}
        style={{ transformOrigin: 'left' }}
      />
    </div>
  );
}
