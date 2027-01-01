import { Navigation } from './site/Navigation'
import { Hero } from './site/Hero'
import { ProjectPage, Work } from './site/Work'
import type { Project } from './site/projects'
import { About, Contact, Services } from './site/Profile'

export default function App({ project }: { project?: Project }) {
  if (project) return <ProjectPage project={project} />

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <Work />
        <Services />
        <About />
      </main>
      <Contact />
    </>
  )
}
