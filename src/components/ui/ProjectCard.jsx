import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

/**
 * Reusable project card with lazy-loaded screenshot, tech badges,
 * and configurable Live Demo / GitHub buttons (disabled when URL is empty).
 */
export default function ProjectCard({ project, index = 0 }) {
  const hasLive = Boolean(project.liveUrl?.trim())
  const hasGithub = Boolean(project.githubUrl?.trim())

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="glass-card group flex flex-col overflow-hidden rounded-2xl transition-colors duration-300 hover:border-purple-500/40 hover:shadow-glow"
    >
      {/* Screenshot container */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-[#080C1C]">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050816]/80 via-transparent to-transparent"
        />
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-purple-300">
          {project.title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        {/* Technology badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-300"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
          {hasLive ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Live demo link not configured yet"
              className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-500"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </button>
          )}

          {hasGithub ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-purple-400/50 hover:bg-white/10"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="GitHub repository link not configured yet"
              className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-500"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </button>
          )}
        </div>
      </div>
    </motion.article>
  )
}
