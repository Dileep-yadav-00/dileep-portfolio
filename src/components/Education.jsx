import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react'
import { education } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic background"
          subtitle="Strong foundation in computer science fundamentals, programming, and software engineering."
        />

        <Reveal className="mt-12">
          <div className="glass-card relative overflow-hidden rounded-2xl p-6 sm:p-8">
            {/* Subtle top accent bar */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400"
            />

            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500/25 to-blue-500/25 text-purple-300 ring-1 ring-purple-500/30">
                  <GraduationCap className="h-7 w-7" />
                </div>

                <div>
                  <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-0.5 text-xs font-medium text-blue-300">
                    {education.status}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-slate-300">
                    {education.collegeName}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 sm:gap-6">
                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400">
                    <Award className="h-3.5 w-3.5 text-purple-400" />
                    CGPA
                  </div>
                  <p className="mt-1 font-display text-xl font-bold text-white">
                    {education.cgpa}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-blue-400" />
                    Graduation
                  </div>
                  <p className="mt-1 font-display text-xl font-bold text-white">
                    {education.graduationYear}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-cyan-400" />
              <span>{education.location}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
