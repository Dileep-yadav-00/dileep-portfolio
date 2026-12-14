import { projects } from '../data/portfolio'
import ProjectCard from './ui/ProjectCard'
import SectionHeading from './ui/SectionHeading'

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Selected applications & builds"
          subtitle="A collection of web development, JavaScript, and full-stack projects built to practice real-world problem solving."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
