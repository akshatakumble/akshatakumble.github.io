import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-16 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <p className="text-[#7c6af7] text-sm font-mono mb-4 tracking-widest uppercase">
          Hi, I'm
        </p>

        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-4">
          Akshata Kumble
        </h1>

        <h2 className="text-xl md:text-2xl text-[#94a3b8] font-light mb-6">
          MS Computer Engineering @ Northeastern
          <span className="text-[#7c6af7]"> · </span>
          ML / AI Engineer
        </h2>

        <p className="text-[#64748b] text-lg max-w-2xl mb-10 leading-relaxed">
          I build AI systems that ship — from diffusion-model video inpainting and
          MoE inference optimization to multi-agent LLM apps and full-stack MLOps
          pipelines.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="https://www.linkedin.com/in/akshata-kumble/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7c6af7] text-white text-sm font-medium hover:bg-[#6a58e0] transition-colors"
          >
            <LinkedInIcon size={16} />
            LinkedIn
          </a>
          <a
            href="https://github.com/akshatakumble"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#1e1e2e] text-[#94a3b8] text-sm font-medium hover:border-[#7c6af7] hover:text-white transition-colors"
          >
            <GitHubIcon size={16} />
            GitHub
          </a>
          <a
            href="mailto:akshata.kumble@gmail.com"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#1e1e2e] text-[#94a3b8] text-sm font-medium hover:border-[#7c6af7] hover:text-white transition-colors"
          >
            <Mail size={16} />
            Email
          </a>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="w-5 h-8 rounded-full border-2 border-[#1e1e2e] flex justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-[#7c6af7]" />
        </motion.div>
      </motion.div>
    </section>
  )
}
