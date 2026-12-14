import { useState } from 'react'
import { User } from 'lucide-react'

/**
 * Circular profile photo with a purple-blue gradient ring and soft glow.
 * Falls back to a gradient placeholder with a User icon if the image is missing.
 */
export default function ProfileAvatar({
  src,
  alt = 'Dileep',
  size = 'hero',
  loading = 'eager',
  className = '',
}) {
  const [hasError, setHasError] = useState(false)
  const showFallback = !src || hasError

  const sizeClasses =
    size === 'hero'
      ? 'h-56 w-56 sm:h-64 sm:w-64 lg:h-72 lg:w-72 p-[3px]'
      : 'h-16 w-16 sm:h-20 sm:w-20 p-[2px]'

  const iconClasses = size === 'hero' ? 'h-20 w-20' : 'h-8 w-8'

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Soft ambient glow behind the ring */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600/40 via-blue-500/35 to-cyan-400/30 blur-2xl"
      />

      {/* Gradient ring */}
      <div
        className={`relative rounded-full bg-gradient-to-tr from-purple-500 via-blue-500 to-cyan-400 shadow-glow ${sizeClasses}`}
      >
        <div className="h-full w-full overflow-hidden rounded-full bg-[#0B1026]">
          {showFallback ? (
            <div
              role="img"
              aria-label={alt}
              className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple-900/60 via-[#0F172A] to-blue-900/60 text-purple-200"
            >
              <User className={iconClasses} strokeWidth={1.6} />
            </div>
          ) : (
            <img
              src={src}
              alt={alt}
              loading={loading}
              onError={() => setHasError(true)}
              className="h-full w-full object-cover object-top"
            />
          )}
        </div>
      </div>
    </div>
  )
}
