import { Github, Linkedin, Mail } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()
  const hasGithub = Boolean(profile.github?.trim())

  return (
    <footer className="border-t border-white/10 bg-[#040612] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <a href="#home" className="font-display text-lg font-bold text-white">
            <span className="gradient-text">{profile.name}</span>
            <span className="text-purple-400">.</span>
          </a>
          <p className="mt-1 text-xs text-slate-400">
            &copy; {year} {profile.name}. {profile.roleTitle}.
          </p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-5">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email Dileep"
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:border-purple-400/40 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dileep LinkedIn"
            className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          {hasGithub && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dileep GitHub"
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:border-purple-400/40 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}
