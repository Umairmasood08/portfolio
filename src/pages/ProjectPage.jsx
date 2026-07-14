import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiCheckCircle, FiExternalLink, FiGithub, FiLayers, FiUsers } from 'react-icons/fi';
import { personal, projects } from '../data/portfolio';

export default function ProjectPage() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <p className="font-mono text-[#76B900] text-sm mb-3">// project not found</p>
          <h1 className="text-2xl font-bold mb-4">This project page does not exist.</h1>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Back to portfolio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white">
      <div className="sticky top-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-[#76B900]/10">
        <div className="section-container flex items-center justify-between h-16">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 font-mono text-sm text-[#A0A0A0] hover:text-[#76B900] transition-colors group"
          >
            <FiArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-200" />
            Back to Portfolio
          </button>

          <span className="font-mono text-sm font-bold">
            <span className="text-[#76B900]">{'<'}</span>
            <span className="text-white">{personal.firstName}</span>
            <span className="text-[#76B900]">{'/>'}</span>
          </span>
        </div>
      </div>

      <section className="section-container py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-sm p-8 md:p-10"
        >
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#76B900]">
              // project case study
            </span>
            <span className="font-mono text-xs text-[#606060]">{project.category}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
                {project.title}
              </h1>
              <p className="text-[#A0A0A0] text-base md:text-lg leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
                  <FiGithub size={15} />
                  GitHub
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
                  <FiExternalLink size={15} />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-[1.4fr_0.8fr] gap-6 mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-sm p-8"
          >
            <h2 className="text-xl font-bold text-white mb-4">Overview</h2>
            <p className="text-[#A0A0A0] leading-relaxed mb-6">{project.overview}</p>

            <h3 className="text-lg font-semibold text-white mb-3">The problem</h3>
            <p className="text-[#A0A0A0] leading-relaxed mb-6">{project.problem}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>

            {project.highlights && (
              <>
                <h3 className="text-lg font-semibold text-white mb-3">Highlights</h3>
                <ul className="space-y-3">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-3 text-[#A0A0A0]">
                      <FiCheckCircle size={16} className="text-[#76B900] mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-sm p-8">
              <div className="flex items-center gap-2 mb-4">
                <FiLayers size={16} className="text-[#76B900]" />
                <h3 className="text-lg font-semibold text-white">Architecture</h3>
              </div>
              <div className="space-y-4">
                {project.architecture?.map((item) => (
                  <div key={item.layer} className="border-l border-[#76B900]/20 pl-4">
                    <p className="font-semibold text-white text-sm">{item.layer}</p>
                    <p className="text-[#A0A0A0] text-sm mt-1">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-sm p-8">
              <h3 className="text-lg font-semibold text-white mb-4">Tech stack</h3>
              <div className="space-y-3">
                {project.techStack?.map((item) => (
                  <div key={item.name}>
                    <p className="text-white font-medium">{item.name}</p>
                    <p className="text-sm text-[#A0A0A0] mt-1">{item.role}</p>
                  </div>
                ))}
              </div>
            </div>

            {project.team && (
              <div className="glass-card rounded-sm p-8">
                <div className="flex items-center gap-2 mb-4">
                  <FiUsers size={16} className="text-[#76B900]" />
                  <h3 className="text-lg font-semibold text-white">Team</h3>
                </div>
                <div className="space-y-3">
                  {project.team.map((member) => (
                    <div key={member.name}>
                      <p className="text-white font-medium">{member.name}</p>
                      <p className="text-sm text-[#A0A0A0] mt-1">{member.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {project.sampleData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card rounded-sm p-8 mt-8"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Sample data</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {project.sampleData.map((item) => (
                <div key={item.name} className="border border-[#1E1E1E] rounded-sm p-4">
                  <p className="font-semibold text-white">{item.name}</p>
                  <p className="text-sm text-[#A0A0A0] mt-2">Assets: {item.assets}</p>
                  <p className="text-sm text-[#A0A0A0]">Income: {item.income}</p>
                  <p className="text-sm text-[#76B900] mt-2">Score: {item.score}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </section>
    </div>
  );
}