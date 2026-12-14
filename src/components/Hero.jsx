import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Box, Mail, MapPin, Sparkles } from 'lucide-react'
import { profile } from '../data/portfolio'
import Profile3DCard from './ui/Profile3DCard'

function TypingRole({ text }) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      index += 1
      setDisplayed(text.slice(0, index))
      if (index >= text.length) {
        clearInterval(timer)
      }
    }, 55)

    return () => clearInterval(timer)
  }, [text])

  return (
    <span className="inline-flex items-center">
      <span className="gradient-text">{displayed}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-blue-400 sm:h-7"
      />
    </span>
  )
}

export default function Hero() {
  const [isProfileRevealed, setIsProfileRevealed] = useState(false)

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-16 sm:py-24"
    >
      {/* 3D Perspective Grid Floor + Floating Gradient Blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Perspective 3D Grid Plane */}
        <div
          className="absolute inset-x-0 bottom-0 h-[62%]"
          style={{ perspective: '700px' }}
        >
          <div
            className="hero-grid-3d h-full w-full opacity-55"
            style={{
              transform: 'rotateX(65deg) scale(1.6)',
              transformOrigin: 'center bottom',
              maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85), transparent 85%)',
              WebkitMaskImage:
                'linear-gradient(to top, rgba(0,0,0,0.85), transparent 85%)',
            }}
          />
        </div>

        {/* Floating Gradient Blobs */}
        <motion.div
          animate={{ x: [0, 35, -20, 0], y: [0, -30, 20, 0], scale: [1, 1.08, 0.95, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-purple-600/25 blur-[110px]"
        />
        <motion.div
          animate={{ x: [0, -40, 25, 0], y: [0, 35, -25, 0], scale: [1, 0.94, 1.06, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-blue-600/25 blur-[120px]"
        />
        <motion.div
          animate={{ x: [0, 20, -20, 0], y: [0, 20, -15, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[100px]"
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:col-span-7 lg:text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-medium text-purple-200">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>{profile.status}</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </h1>

          <p className="mt-4 font-display text-xl font-semibold text-slate-200 sm:text-2xl">
            <TypingRole text={profile.roleTitle} />
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400 lg:mx-0 sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-5 flex items-center justify-center gap-2 text-sm text-slate-400 lg:justify-start">
            <MapPin className="h-4 w-4 text-blue-400" />
            <span>{profile.location}</span>
          </div>

          {/* CTA Buttons + Interactive 3D Reveal Trigger */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:scale-[1.02] hover:opacity-95"
            >
              View My Work
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-colors hover:border-purple-400/50 hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-purple-400" />
              Contact Me
            </a>

            <button
              type="button"
              onClick={() => setIsProfileRevealed((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-5 py-3.5 text-sm font-semibold text-cyan-200 backdrop-blur-md transition-all hover:border-cyan-400/70 hover:bg-cyan-500/20"
            >
              <Box className="h-4 w-4 text-cyan-400" />
              {isProfileRevealed ? 'Hide 3D Profile' : 'Reveal 3D Profile'}
            </button>
          </div>
        </motion.div>

        {/* Right Interactive 3D Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <Profile3DCard
            photo={profile.photo}
            name={profile.name}
            roleTitle={profile.roleTitle}
            degree={profile.degree}
            cgpa={profile.cgpa}
            location={profile.location}
            isRevealed={isProfileRevealed}
            onToggle={() => setIsProfileRevealed((prev) => !prev)}
          />
        </motion.div>
      </div>
    </section>
  )
}
