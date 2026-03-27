import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const stats = [
  { label: 'MS Computer Engineering', sub: 'Northeastern University' },
  { label: 'Boston, MA', sub: 'Available for roles' },
  { label: '2 Publications', sub: 'IEEE · Springer' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-28 px-6 max-w-5xl mx-auto" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <p className="text-[#7c6af7] text-sm font-mono tracking-widest uppercase mb-3">About</p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Who I am</h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-4 text-[#94a3b8] text-lg leading-relaxed">
            <p>
              I'm an ML/AI engineer pursuing my Master's in Computer Engineering at Northeastern University,
              focused on building systems that bridge cutting-edge research and real-world deployment.
            </p>
            <p>
              My work spans large-model inference optimization, generative AI, multi-agent LLM systems,
              and full-stack MLOps pipelines — from AMD MI300X GPU benchmarking to production RAG platforms
              used in commercial real estate.
            </p>
            <p>
              I care about systems that actually work at scale, not just in notebooks.
            </p>
          </div>

          <div className="grid gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="px-5 py-4 rounded-xl bg-[#111118] border border-[#1e1e2e] hover:border-[#7c6af7]/40 transition-colors"
              >
                <p className="text-white font-medium">{s.label}</p>
                <p className="text-[#64748b] text-sm mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
