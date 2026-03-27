import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Lock } from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import { projects } from '../data/projects'

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-28 px-6 max-w-5xl mx-auto" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <p className="text-[#7c6af7] text-sm font-mono tracking-widest uppercase mb-3">Work</p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">Featured Projects</h2>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group flex flex-col p-6 rounded-xl bg-[#111118] border border-[#1e1e2e] hover:border-[#7c6af7]/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-white font-semibold text-lg leading-snug pr-4">
                  {project.title}
                </h3>
                <div className="flex gap-2 shrink-0 mt-0.5">
                  {project.note === 'proprietary' ? (
                    <span className="flex items-center gap-1 text-xs text-[#64748b] border border-[#1e1e2e] rounded px-2 py-0.5">
                      <Lock size={10} />
                      proprietary
                    </span>
                  ) : (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#64748b] hover:text-[#a89cf7] transition-colors"
                      aria-label="GitHub"
                    >
                      <GitHubIcon size={18} />
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#64748b] hover:text-[#a89cf7] transition-colors"
                    aria-label="Open"
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              <p className="text-[#64748b] text-sm leading-relaxed mb-5 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-auto">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 rounded bg-[#7c6af7]/10 text-[#a89cf7] border border-[#7c6af7]/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
