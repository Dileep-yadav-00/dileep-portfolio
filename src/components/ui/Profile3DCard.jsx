import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Box, GraduationCap, MapPin, RotateCcw, Sparkles } from 'lucide-react'
import ProfileAvatar from './ProfileAvatar'

/**
 * Interactive 3D profile showcase card.
 * Starts as a 3D interactive cover portal; clicking flips & unfolds
 * Dileep's profile photo and metadata with multi-layer Z-depth and mouse tilt.
 */
export default function Profile3DCard({
  photo,
  name,
  roleTitle,
  degree,
  cgpa,
  location,
  isRevealed,
  onToggle,
}) {
  const cardRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  // Normalized cursor coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 180, damping: 20, mass: 0.6 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), springConfig)
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [15, 85]), springConfig)
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, 85]), springConfig)

  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(167, 139, 250, 0.28), rgba(59, 130, 246, 0.1) 40%, transparent 70%)`
  )

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(nx)
    mouseY.set(ny)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div
      className="relative mx-auto w-full max-w-[360px] select-none sm:max-w-[390px]"
      style={{ perspective: 1300 }}
    >
      {/* Ambient 3D shadow / glow floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 left-1/2 h-12 w-4/5 -translate-x-1/2 rounded-full bg-gradient-to-r from-purple-600/40 via-blue-500/40 to-cyan-400/30 blur-2xl"
      />

      {/* Mouse-tracking 3D tilt wrapper */}
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={
          isHovered
            ? undefined
            : {
                y: [0, -8, 0],
              }
        }
        transition={{
          y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="relative w-full"
      >
        {/* 3D Flip container (0deg = Portal Cover, 180deg = Revealed 3D Profile) */}
        <motion.div
          animate={{ rotateY: isRevealed ? 180 : 0 }}
          transition={{ duration: 0.85, type: 'spring', stiffness: 120, damping: 16 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative h-[440px] w-full sm:h-[470px]"
        >
          {/* ================= FRONT FACE: 3D INTERACTIVE PORTAL ================= */}
          <div
            onClick={() => !isRevealed && onToggle()}
            role="button"
            tabIndex={isRevealed ? -1 : 0}
            aria-label="Click to reveal Dileep's 3D profile"
            onKeyDown={(e) => {
              if (!isRevealed && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault()
                onToggle()
              }
            }}
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transformStyle: 'preserve-3d',
            }}
            className={`glass-card group absolute inset-0 flex cursor-pointer flex-col items-center justify-between overflow-hidden rounded-3xl border border-purple-500/30 p-7 text-center shadow-glow transition-shadow duration-300 hover:border-purple-400/60 ${
              isRevealed ? 'pointer-events-none' : ''
            }`}
          >
            {/* Dynamic cursor spotlight */}
            <motion.div
              aria-hidden="true"
              style={{ background: glareBackground }}
              className="pointer-events-none absolute inset-0"
            />

            {/* Top tag pushed forward in Z-space */}
            <div
              style={{ transform: 'translateZ(35px)' }}
              className="relative z-10 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1 text-xs font-medium text-blue-200"
            >
              <Box className="h-3.5 w-3.5 text-blue-400" />
              <span>Interactive 3D Profile</span>
            </div>

            {/* Center 3D Gyroscope Rings + Monogram Core */}
            <div
              style={{ transform: 'translateZ(60px)', transformStyle: 'preserve-3d' }}
              className="relative my-4 flex h-44 w-44 items-center justify-center"
            >
              {/* Spinning 3D tilted ring 1 */}
              <motion.div
                animate={{ rotateZ: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                style={{ transform: 'rotateX(68deg) rotateY(15deg)' }}
                className="absolute inset-0 rounded-full border-2 border-purple-400/45 shadow-[0_0_25px_rgba(139,92,246,0.35)]"
              />
              {/* Spinning 3D tilted ring 2 */}
              <motion.div
                animate={{ rotateZ: -360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                style={{ transform: 'rotateX(65deg) rotateY(-45deg)' }}
                className="absolute inset-3 rounded-full border-2 border-blue-400/45 shadow-[0_0_25px_rgba(59,130,246,0.35)]"
              />
              {/* Core 3D sphere/badge */}
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 p-[2px] shadow-glow transition-transform duration-300 group-hover:scale-110">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#070B1E]">
                  <span className="font-display text-4xl font-bold gradient-text">
                    {name.charAt(0)}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom prompt & button pushed forward in Z-space */}
            <div style={{ transform: 'translateZ(45px)' }} className="relative z-10 w-full">
              <p className="font-display text-lg font-semibold text-white">
                {name} &middot; Software Developer
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Move cursor to tilt &middot; Click to unfold profile
              </p>

              <div className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition-transform duration-300 group-hover:scale-[1.03]">
                <Sparkles className="h-4 w-4" />
                Click to Reveal 3D Profile
              </div>
            </div>
          </div>

          {/* ================= BACK FACE: REVEALED 3D PROFILE ================= */}
          <div
            style={{
              transform: 'rotateY(180deg)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transformStyle: 'preserve-3d',
            }}
            className={`glass-card absolute inset-0 flex flex-col items-center justify-between overflow-visible rounded-3xl border border-purple-500/40 p-6 text-center shadow-glow ${
              isRevealed ? '' : 'pointer-events-none'
            }`}
          >
            {/* Specular 3D glare inside card */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
              <motion.div
                aria-hidden="true"
                style={{ background: glareBackground }}
                className="h-full w-full"
              />
            </div>

            {/* Top Floating 3D Badge (high Z-depth) */}
            <div
              style={{ transform: 'translateZ(65px)' }}
              className="relative z-20 flex w-full items-center justify-between gap-2"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300 backdrop-blur-md">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Open to Internships
              </span>

              <button
                type="button"
                onClick={onToggle}
                aria-label="Flip back 3D card"
                title="Flip back"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:border-purple-400/50 hover:bg-white/15"
              >
                <RotateCcw className="h-3 w-3" />
                Flip
              </button>
            </div>

            {/* 3D Popped Profile Photo + Orbital Ring */}
            <div
              style={{ transform: 'translateZ(55px)', transformStyle: 'preserve-3d' }}
              className="relative my-2 flex items-center justify-center"
            >
              {/* Orbiting 3D Halo behind/around photo */}
              <motion.div
                animate={{ rotateZ: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                style={{ transform: 'translateZ(-15px) rotateX(72deg)' }}
                className="pointer-events-none absolute -inset-6 rounded-full border border-dashed border-cyan-400/45"
              />
              <ProfileAvatar
                src={photo}
                alt={name}
                size="hero"
                loading="eager"
                className="!scale-90 sm:!scale-95"
              />
            </div>

            {/* Floating 3D Info Chips (highest Z-depth for parallax) */}
            <div
              style={{ transform: 'translateZ(75px)' }}
              className="relative z-20 w-full space-y-2.5"
            >
              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  {name}
                </h2>
                <p className="text-xs font-semibold uppercase tracking-wider gradient-text">
                  {roleTitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/25 bg-[#090E23]/90 px-2.5 py-1 text-[11px] font-medium text-purple-200 shadow-lg">
                  <GraduationCap className="h-3.5 w-3.5 text-purple-400" />
                  {degree} &middot; {cgpa}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/25 bg-[#090E23]/90 px-2.5 py-1 text-[11px] font-medium text-blue-200 shadow-lg">
                  <MapPin className="h-3.5 w-3.5 text-blue-400" />
                  {location.split(',')[0]}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
