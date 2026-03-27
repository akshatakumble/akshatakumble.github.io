import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, BookOpen } from 'lucide-react'
import { publications } from '../data/projects'

export default function Research() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="research" className="py-28 px-6 max-w-5xl mx-auto" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <p className="text-[#7c6af7] text-sm font-mono tracking-widest uppercase mb-3">Research</p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">Publications</h2>

        <div className="grid md:grid-cols-2 gap-5">
          {publications.map((pub, i) => (
            <motion.a
              key={pub.title}
              href={pub.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group flex flex-col p-6 rounded-xl bg-[#111118] border border-[#1e1e2e] hover:border-[#7c6af7]/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-2 rounded-lg bg-[#7c6af7]/10 text-[#a89cf7]">
                  <BookOpen size={18} />
                </div>
                <ExternalLink size={16} className="text-[#64748b] group-hover:text-[#a89cf7] transition-colors mt-1" />
              </div>

              <h3 className="text-white font-semibold mb-2 leading-snug">
                {pub.title}
              </h3>

              <p className="text-[#7c6af7] text-sm mb-1">{pub.venue}</p>
              <p className="text-[#64748b] text-sm mb-5">{pub.year}</p>

              <div className="flex flex-wrap gap-1.5 mt-auto">
                {pub.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 rounded bg-[#1e1e2e] text-[#64748b]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
