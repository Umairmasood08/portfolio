import { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiArrowLeft, FiGithub, FiExternalLink, FiCheck, FiLayers,
  FiCpu, FiDatabase, FiUsers, FiFilm, FiPlay, FiUser,
  FiActivity, FiAlertTriangle, FiZap, FiTarget, FiMap,
} from 'react-icons/fi';
import { projects } from '../data/portfolio';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectChart from '../components/ProjectChart';
import RadialStat from '../components/RadialStat';
import NetworkIllustration from '../components/NetworkIllustration';
import CursorGlow from '../components/CursorGlow';
import ScrollToTop from '../components/ScrollToTop';

export default function ProjectPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="relative bg-[#0A0A0A] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="font-mono text-[#76B900] text-sm mb-2">// 404</p>
          <h1 className="text-2xl font-bold text-white mb-6">Project not found</h1>
          <button onClick={() => navigate('/')} className="btn-primary">
            Back to portfolio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-[#0A0A0A] min-h-screen noise-overlay">
      <CursorGlow />
      <Navbar />

      <main className="pt-28 pb-24">
        <div className="section-container max-w-4xl mx-auto">

          {/* Back button */}
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate('/#projects')}
            className="flex items-center gap-2 text-[#606060] hover:text-[#76B900] transition-colors font-mono text-xs mb-8 group"
          >
            <FiArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            back to projects
          </motion.button>

          {/* Video — leads the page, details live below on scroll */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <ProjectVideo project={project} />
          </motion.div>

          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div className={`h-px bg-gradient-to-r ${project.gradient || 'from-[#76B900]/30 to-transparent'} mb-8`} />

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono text-xs text-[#76B900] bg-[#76B900]/10 px-2 py-0.5 rounded-sm">
                {project.category}
              </span>
              {project.featured && (
                <span className="font-mono text-xs text-[#A0A0A0] border border-[#1E1E1E] px-2 py-0.5 rounded-sm">
                  featured
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">{project.title}</h1>
            <p className="text-[#A0A0A0] text-base leading-relaxed mb-6 max-w-2xl">{project.overview}</p>

            {/* Links — real link if present, professional "coming soon" placeholder if not */}
            <div className="flex flex-wrap gap-3 mb-8">
              <LinkButton href={project.github} icon={<FiGithub size={15} />} label="View on GitHub" placeholder="Repo — Coming Soon" primary={false} />
              <LinkButton href={project.live} icon={<FiExternalLink size={15} />} label="Live Demo" placeholder="Live Demo — Coming Soon" primary />
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </motion.div>

          <Divider />

          {/* Problem */}
          <Section delay={0.1} icon={<FiCpu size={16} className="text-[#76B900]" />} label="// the problem">
            <p className="text-[#A0A0A0] leading-relaxed">{project.problem}</p>
          </Section>

          <Divider />

          {/* Architecture */}
          {project.architecture && (
            <>
              <Section delay={0.15} icon={<FiLayers size={16} className="text-[#76B900]" />} label="// architecture">
                <div className="space-y-3">
                  {project.architecture.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="glass-card rounded-sm p-4 flex gap-4 items-start"
                    >
                      <div className="flex items-center gap-2 shrink-0 w-36">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#76B900] shrink-0" />
                        <span className="font-mono text-xs text-[#76B900]">{item.layer}</span>
                      </div>
                      <p className="text-sm text-[#A0A0A0]">{item.detail}</p>
                    </motion.div>
                  ))}
                </div>
              </Section>
              <Divider />
            </>
          )}

          {/* Pin Mapping — RFID specific */}
          {project.pinMapping && (
            <>
              <Section delay={0.15} icon={<FiCpu size={16} className="text-[#76B900]" />} label="// pin mapping">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#1E1E1E]">
                        {['ESP32 GPIO', 'MFRC522 Pin', 'Role'].map((h) => (
                          <th key={h} className="text-left font-mono text-xs text-[#76B900] pb-3 pr-6">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {project.pinMapping.map((row, i) => (
                        <tr key={i} className="border-b border-[#1E1E1E]/50">
                          <td className="py-3 pr-6 font-mono text-xs text-white">{row.esp32}</td>
                          <td className="py-3 pr-6 font-mono text-xs text-[#A0A0A0]">{row.mfrc522}</td>
                          <td className="py-3 text-xs text-[#A0A0A0]">{row.role}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Section>
              <Divider />
            </>
          )}

          {/* DB Schema — FitFusion specific */}
          {project.dbSchema && (
            <>
              <Section delay={0.15} icon={<FiDatabase size={16} className="text-[#76B900]" />} label="// database schema">
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.dbSchema.map((t, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="glass-card rounded-sm p-4"
                    >
                      <p className="font-mono text-xs text-[#76B900] mb-2">{t.table}</p>
                      <p className="text-xs text-[#606060]">{t.fields}</p>
                    </motion.div>
                  ))}
                </div>
              </Section>
              <Divider />
            </>
          )}

          {/* Sample Data — Tax Shield specific */}
          {project.sampleData && (
            <>
              <Section delay={0.15} icon={<FiDatabase size={16} className="text-[#76B900]" />} label="// audit workspace — sample data">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#1E1E1E]">
                        {['Entity', 'Luxury Assets', 'Declared Income', 'Risk Score'].map((h) => (
                          <th key={h} className="text-left font-mono text-xs text-[#76B900] pb-3 pr-4">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {project.sampleData.map((row, i) => (
                        <tr key={i} className="border-b border-[#1E1E1E]/50">
                          <td className="py-3 pr-4 text-xs text-white">{row.name}</td>
                          <td className="py-3 pr-4 font-mono text-xs text-[#A0A0A0]">{row.assets}</td>
                          <td className="py-3 pr-4 font-mono text-xs text-[#A0A0A0]">{row.income}</td>
                          <td className="py-3">
                            <span className={`font-mono text-xs font-bold ${row.score >= 99 ? 'text-red-400' : row.score >= 97 ? 'text-orange-400' : 'text-yellow-400'}`}>
                              {row.score}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="font-mono text-xs text-[#606060] mt-4">
                    Monitoring <span className="text-[#76B900]">2,024</span> entities — <span className="text-red-400">300</span> critical anomalies flagged
                  </p>
                </div>
              </Section>
              <Divider />
            </>
          )}

          {/* System Metrics — real numbers from the project deck, charted */}
          {project.metrics && (
            <>
              <Section delay={0.18} icon={<FiActivity size={16} className="text-[#76B900]" />} label="// system metrics">
                <div className="relative">
                  <NetworkIllustration className="absolute -top-6 right-0 w-48 h-32 opacity-40 pointer-events-none hidden md:block" />

                  {/* Stat cards */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 relative">
                    {[
                      { icon: <FiDatabase size={16} />, value: project.metrics.entitiesMonitored.toLocaleString(), label: 'Entities Monitored' },
                      { icon: <FiAlertTriangle size={16} />, value: project.metrics.criticalAnomalies, label: 'Critical Anomalies' },
                      { icon: <FiZap size={16} />, value: project.metrics.queryLatency, label: 'Query Latency' },
                      { icon: <FiTarget size={16} />, value: project.metrics.riskScoreRange, label: 'Risk Score Range' },
                    ].map((s, i) => (
                      <motion.div
                        key={s.label}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="glass-card rounded-sm p-4 text-center"
                      >
                        <div className="text-[#76B900] flex justify-center mb-2">{s.icon}</div>
                        <div className="text-lg font-black text-white">{s.value}</div>
                        <div className="font-mono text-[9px] text-[#606060] mt-1 uppercase tracking-wide">{s.label}</div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Charts */}
                  <div className="grid md:grid-cols-[1fr_260px] gap-4 items-stretch">
                    {project.sampleData && (
                      <ProjectChart
                        title="Risk Score — Top Flagged Entities"
                        data={project.sampleData.map((r) => ({ label: r.name, value: r.score }))}
                        maxOverride={100}
                      />
                    )}
                    <RadialStat
                      value={project.metrics.criticalAnomalies}
                      max={project.metrics.entitiesMonitored}
                      label="Flag Rate"
                      sublabel={`${project.metrics.criticalAnomalies} / ${project.metrics.entitiesMonitored}`}
                    />
                  </div>
                  <p className="font-mono text-[11px] text-[#505050] mt-4 leading-relaxed">
                    Flag rate reflects the share of monitored entities crossing the critical-anomaly
                    threshold — not a labeled-accuracy benchmark, since the engine scores risk rather
                    than classifying against ground-truth fraud labels.
                  </p>
                </div>
              </Section>
              <Divider />
            </>
          )}

          {/* Engine Internals */}
          {project.engineInternals && (
            <>
              <Section delay={0.2} icon={<FiCpu size={16} className="text-[#76B900]" />} label="// engine internals">
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.engineInternals.map((item, i) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="glass-card rounded-sm p-4"
                    >
                      <p className="font-mono text-xs text-[#76B900] mb-2">{item.title}</p>
                      <p className="text-xs text-[#A0A0A0] leading-relaxed">{item.detail}</p>
                    </motion.div>
                  ))}
                </div>
              </Section>
              <Divider />
            </>
          )}

          {/* Tech Stack */}
          {project.techStack && (
            <>
              <Section delay={0.2} icon={<FiLayers size={16} className="text-[#76B900]" />} label="// tech stack">
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.techStack.map((t, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="glass-card rounded-sm p-4 flex gap-3 items-start"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#76B900] mt-1.5 shrink-0" />
                      <div>
                        <p className="font-mono text-xs text-white mb-0.5">{t.name}</p>
                        <p className="text-xs text-[#606060]">{t.role}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Section>
              <Divider />
            </>
          )}

          {/* Highlights */}
          {project.highlights && (
            <>
              <Section delay={0.25} icon={<FiCheck size={16} className="text-[#76B900]" />} label="// highlights">
                <ul className="space-y-3">
                  {project.highlights.map((h, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-3 text-sm text-[#A0A0A0]"
                    >
                      <FiCheck size={14} className="text-[#76B900] mt-0.5 shrink-0" />
                      {h}
                    </motion.li>
                  ))}
                </ul>
              </Section>
              <Divider />
            </>
          )}

          {/* Roadmap */}
          {project.roadmap && (
            <>
              <Section delay={0.27} icon={<FiMap size={16} className="text-[#76B900]" />} label="// road ahead">
                <div className="grid sm:grid-cols-3 gap-3">
                  {project.roadmap.map((item, i) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.07 }}
                      className="glass-card rounded-sm p-4"
                    >
                      <span className="font-mono text-[10px] text-[#76B900]/60 block mb-2">
                        0{i + 1}
                      </span>
                      <p className="font-mono text-xs text-white mb-2">{item.title}</p>
                      <p className="text-xs text-[#A0A0A0] leading-relaxed">{item.detail}</p>
                    </motion.div>
                  ))}
                </div>
              </Section>
              <Divider />
            </>
          )}

          {/* Team — with avatar placeholders */}
          {project.team && (
            <>
              <Section delay={0.3} icon={<FiUsers size={16} className="text-[#76B900]" />} label="// team">
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.team.map((member, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="glass-card rounded-sm p-4 flex items-center gap-4"
                    >
                      <TeamAvatar name={member.name} />
                      <div>
                        <p className="text-sm font-semibold text-white">{member.name}</p>
                        <p className="text-xs text-[#606060] mt-0.5">{member.role}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Section>
              <Divider />
            </>
          )}

          {/* Other Projects */}
          <Section delay={0.3} label="// other projects">
            <div className="grid sm:grid-cols-2 gap-4">
              {projects
                .filter((p) => p.slug !== project.slug)
                .slice(0, 4)
                .map((p) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    onClick={() => { navigate(`/projects/${p.slug}`); window.scrollTo(0, 0); }}
                    className="glass-card rounded-sm p-4 cursor-pointer hover:border-[#76B900]/25
                               transition-all duration-200 hover:shadow-nvidia group"
                  >
                    <div className={`h-px bg-gradient-to-r ${p.gradient || 'from-[#76B900]/20 to-transparent'} mb-3`} />
                    <p className="font-mono text-xs text-[#76B900] mb-1">{p.category}</p>
                    <h3 className="text-sm font-bold text-white group-hover:text-[#76B900] transition-colors">{p.title}</h3>
                  </motion.div>
                ))}
            </div>
          </Section>

        </div>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}

function Divider() {
  return (
    <div className="my-10">
      <div className="h-px bg-gradient-to-r from-transparent via-[#76B900]/10 to-transparent" />
    </div>
  );
}

function Section({ children, label, icon, delay = 0 }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
    >
      <div className="flex items-center gap-2 mb-5">
        {icon}
        <span className="font-mono text-xs text-[#76B900]">{label}</span>
      </div>
      {children}
    </motion.section>
  );
}

// Video leads the page. Drop a matching file in /public/videos/projects/
// (path is set per-project in portfolio.js). Until it exists, shows a
// clean "coming soon" placeholder instead of a broken player.
function ProjectVideo({ project }) {
  const videoRef = useRef(null);
  const [errored, setErrored] = useState(false);
  const [playing, setPlaying] = useState(false);

  if (!project.video || errored) {
    return (
      <div
        className="relative w-full aspect-video rounded-sm overflow-hidden flex flex-col items-center justify-center gap-3"
        style={{ border: '1px solid rgba(118,185,0,0.15)', background: 'linear-gradient(160deg, #111214 0%, #0A0A0A 100%)' }}
      >
        <FiFilm size={28} className="text-[#303030]" />
        <p className="font-mono text-[11px] text-[#404040] tracking-[0.2em]">PROJECT WALKTHROUGH — COMING SOON</p>
      </div>
    );
  }

  return (
    <div
      className="relative w-full aspect-video rounded-sm overflow-hidden bg-black"
      style={{ border: '1px solid rgba(118,185,0,0.2)', boxShadow: '0 0 40px rgba(118,185,0,0.08)' }}
    >
      <video
        ref={videoRef}
        src={project.video}
        controls={playing}
        onError={() => setErrored(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="w-full h-full object-cover"
      />
      {!playing && (
        <button
          onClick={() => videoRef.current?.play()}
          className="absolute inset-0 flex items-center justify-center bg-[#0A0A0A]/30 hover:bg-[#0A0A0A]/40 transition-colors group"
        >
          <span className="w-16 h-16 rounded-full flex items-center justify-center bg-[#0A0A0A]/70 border border-[#76B900]/50 group-hover:border-[#76B900] group-hover:shadow-[0_0_25px_#76B90066] transition-all">
            <FiPlay size={22} className="text-[#76B900] ml-1" />
          </span>
        </button>
      )}
    </div>
  );
}

// Circular team avatar — falls back to initials monogram if no photo yet.
// Drop matching files in /public/images/team/<slug-of-name>.jpg
function TeamAvatar({ name }) {
  const [errored, setErrored] = useState(false);
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

  return (
    <div
      className="w-12 h-12 rounded-full overflow-hidden shrink-0 flex items-center justify-center"
      style={{ border: '1.5px solid rgba(118,185,0,0.35)', background: '#111' }}
    >
      {!errored ? (
        <img
          src={`/images/team/${slug}.jpg`}
          alt={name}
          onError={() => setErrored(true)}
          className="w-full h-full object-cover"
        />
      ) : initials ? (
        <span className="font-mono text-xs text-[#76B900]">{initials}</span>
      ) : (
        <FiUser size={16} className="text-[#404040]" />
      )}
    </div>
  );
}

// Real link if the URL exists; otherwise a professional disabled
// "coming soon" placeholder instead of hiding the button entirely.
function LinkButton({ href, icon, label, placeholder, primary }) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center gap-2 text-sm ${primary ? 'btn-primary' : 'btn-secondary'}`}
      >
        {icon} {label}
      </a>
    );
  }
  return (
    <span className="flex items-center gap-2 text-sm px-4 py-2 rounded-sm border border-dashed border-[#2A2A2A] text-[#505050] cursor-not-allowed select-none">
      {icon} {placeholder}
    </span>
  );
}