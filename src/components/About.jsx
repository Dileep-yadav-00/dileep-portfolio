import { GraduationCap, MapPin, Target } from 'lucide-react'
import { aboutHighlights, education, profile } from '../data/portfolio'
import ProfileAvatar from './ui/ProfileAvatar'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Building practical software with curiosity and consistency"
          subtitle="A closer look at my background, academic foundation, and career direction."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Bio Card */}
          <Reveal className="lg:col-span-7">
            <div className="glass-card h-full rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-4">
                <ProfileAvatar
                  src={profile.photo}
                  alt={profile.name}
                  size="sm"
                  loading="lazy"
                />
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {profile.name}
                  </h3>
                  <p className="text-sm font-medium text-purple-300">
                    {profile.roleTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">{profile.status}</p>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-slate-300">
                {profile.intro}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-purple-400" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Education
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {education.degree}
                    </p>
                    <p className="text-xs text-slate-400">CGPA: {education.cgpa}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Target className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Career Goal
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      {profile.careerGoal}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Lucknow, UP
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Journey & Goals Cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {aboutHighlights.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.1}>
                <div className="glass-card rounded-2xl p-5 transition-colors duration-300 hover:border-purple-500/35">
                  <h3 className="font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
