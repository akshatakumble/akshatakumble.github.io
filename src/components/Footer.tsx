import { Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

export default function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-[#1e1e2e]">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="text-white font-semibold mb-1">Akshata Kumble</p>
          <p className="text-[#64748b] text-sm">Open to ML/AI engineering roles and research collaborations.</p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://www.linkedin.com/in/akshata-kumble/"
            target="_blank"
            rel="noreferrer"
            className="text-[#64748b] hover:text-[#a89cf7] transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={20} />
          </a>
          <a
            href="https://github.com/akshatakumble"
            target="_blank"
            rel="noreferrer"
            className="text-[#64748b] hover:text-[#a89cf7] transition-colors"
            aria-label="GitHub"
          >
            <GitHubIcon size={20} />
          </a>
          <a
            href="mailto:akshata.kumble@gmail.com"
            className="text-[#64748b] hover:text-[#a89cf7] transition-colors"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-8 pt-6 border-t border-[#1e1e2e]">
        <p className="text-[#64748b] text-xs text-center">
          akshata.kumble@gmail.com · kumble.a@northeastern.edu
        </p>
      </div>
    </footer>
  )
}
