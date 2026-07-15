import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiInstagram, FiMail, FiSend, FiCheck } from 'react-icons/fi';
import SectionHeader from '../components/SectionHeader';
import { personal, social } from '../data/portfolio';
import { staggerContainerVariants, cardVariants } from '../hooks/useScrollAnimation';

// Pulls the real handle straight out of the URL instead of hardcoding it,
// so it always matches whatever's actually in `social`.
const usernameFromUrl = (url) => {
  if (!url) return '';
  try {
    return new URL(url).pathname.replace(/^\/|\/$/g, '');
  } catch {
    return url;
  }
};

const socialLinks = [
  { label: 'GitHub', href: social.github, icon: FiGithub, handle: `@${usernameFromUrl(social.github)}` },
  { label: 'LinkedIn', href: social.linkedin, icon: FiLinkedin, handle: usernameFromUrl(social.linkedin) },
  { label: 'Instagram', href: social.instagram, icon: FiInstagram, handle: `@${usernameFromUrl(social.instagram)}` },
  { label: 'Email', href: `mailto:${social.email}`, icon: FiMail, handle: social.email },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate async — wire up your backend or Formspree/EmailJS here
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('sent');
    setTimeout(() => {
      setStatus('idle');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-28 relative">
      <div
        className="absolute inset-x-0 bottom-0 h-[300px] pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(118,185,0,0.03), transparent)' }}
      />

      <div className="section-container relative">
        <SectionHeader
          label="// let's talk"
          title="Get In Touch"
          subtitle="Have a project in mind, want to collaborate, or just want to say hi? My inbox is always open."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Social links */}
          <motion.div
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <motion.p
              variants={cardVariants}
              className="text-[#A0A0A0] leading-relaxed mb-8"
            >
              Whether you're looking for a developer to join your team, 
              a freelancer to ship your next project, or just want to connect — 
              I'm available and would love to hear from you.
            </motion.p>

            {socialLinks.map(({ label, href, icon: Icon, handle }) => (
              <motion.a
                key={label}
                variants={cardVariants}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 6 }}
                className="flex items-center gap-4 p-4 glass-card rounded-sm group
                           hover:border-[#76B900]/30 hover:shadow-nvidia-sm transition-all duration-300"
              >
                <div className="w-10 h-10 flex items-center justify-center 
                                bg-[#76B900]/10 border border-[#76B900]/20 rounded-sm
                                group-hover:bg-[#76B900]/20 transition-colors">
                  <Icon size={18} className="text-[#76B900]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-[#76B900] transition-colors">
                    {label}
                  </p>
                  <p className="font-mono text-xs text-[#606060]">{handle}</p>
                </div>
                <span className="ml-auto text-[#1E1E1E] group-hover:text-[#76B900] transition-colors font-mono text-lg">
                  →
                </span>
              </motion.a>
            ))}
          </motion.div>

          {/* Right — Contact form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-sm p-8"
          >
            <h3 className="font-mono text-sm text-[#76B900] tracking-wider mb-6 uppercase">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <FormField
                  label="Name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <FormField
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <FormField
                label="Subject"
                name="subject"
                type="text"
                placeholder="What's this about?"
                value={form.subject}
                onChange={handleChange}
                required
              />
              <div>
                <label className="block font-mono text-xs text-[#76B900] mb-2 tracking-wider">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Your message..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0D0D0D] border border-[#1E1E1E] rounded-sm px-4 py-3
                             font-sans text-sm text-white placeholder-[#404040] resize-none
                             focus:outline-none focus:border-[#76B900]/50 focus:shadow-[0_0_10px_#76B90022]
                             transition-all duration-200"
                />
              </div>

              <button
                type="submit"
                disabled={status !== 'idle'}
                className={`w-full py-3 font-mono text-sm font-semibold rounded-sm
                            flex items-center justify-center gap-2 transition-all duration-300
                            ${status === 'sent'
                              ? 'bg-[#5A8A00] text-white cursor-default'
                              : status === 'sending'
                              ? 'bg-[#76B900]/50 text-black cursor-not-allowed'
                              : 'btn-primary w-full justify-center'
                            }`}
              >
                {status === 'idle' && <><FiSend size={16} /> Send Message</>}
                {status === 'sending' && (
                  <>
                    <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    Sending...
                  </>
                )}
                {status === 'sent' && <><FiCheck size={16} /> Message Sent!</>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FormField({ label, name, type, placeholder, value, onChange, required }) {
  return (
    <div>
      <label className="block font-mono text-xs text-[#76B900] mb-2 tracking-wider">
        {label}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full bg-[#0D0D0D] border border-[#1E1E1E] rounded-sm px-4 py-3
                   font-sans text-sm text-white placeholder-[#404040]
                   focus:outline-none focus:border-[#76B900]/50 focus:shadow-[0_0_10px_#76B90022]
                   transition-all duration-200"
      />
    </div>
  );
}