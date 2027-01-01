import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowUpRight, LayoutGrid, List, X } from 'lucide-react'
import { Artwork } from './Artwork'
import { projectAt, projectPath, projects, type Project } from './projects'
import { booking, email } from './links'

function ProjectExample({ project, standalone = false }: { project: Project; standalone?: boolean }) {
  const [choice, setChoice] = useState(0)
  const sample = project.example.choices[choice]
  const Heading = standalone ? 'h2' : 'h3'
  return (
    <div className="example">
      <p className="overline">Interactive example · Sample data</p>
      <Heading>{project.example.title}</Heading>
      <div className="choices">
        {project.example.choices.map(({ label }, i) => (
          <button type="button" key={label} aria-pressed={i === choice} onClick={() => setChoice(i)}>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div key={choice} className="answer">
          <p>{sample.detail}</p>
          <small>{sample.source}</small>
        </div>
      </div>
    </div>
  )
}

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="actions">
      <a
        className="pill"
        href={`mailto:${email}?subject=${encodeURIComponent('Project enquiry inspired by ' + project.name)}`}
      >
        Discuss a similar project <ArrowUpRight size={17} />
      </a>
      {project.repository && (
        <a className="text-link" href={project.repository} target="_blank" rel="noreferrer">
          View on GitHub <ArrowUpRight size={17} />
        </a>
      )}
      {project.link && (
        <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
          Visit site <ArrowUpRight size={17} />
        </a>
      )}
    </div>
  )
}

export function ProjectPage({ project }: { project: Project }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <div className="case-page wrap">
      <header className="nav-row">
        <a className="home" href="/" aria-label="Hassan Warraich, home">
          <img src="/hw.svg" width="69" height="34" alt="" />
        </a>
        <a className="text-link" href="/#projects">All work</a>
        <a className="pill book" href={booking} target="_blank" rel="noreferrer">
          Book a call <ArrowUpRight size={15} />
        </a>
      </header>
      <main>
        <div className="case-heading">
          <p>{project.category}</p>
          <h1>{project.name}</h1>
        </div>
        <Artwork project={project} />
        <div className="case-body">
          <section aria-label="Project overview">
            <h2>{project.pitch}</h2>
            <p>{project.story}</p>
            <ul className="stack">
              {project.stack.map(tool => <li key={tool}>{tool}</li>)}
            </ul>
            <ProjectActions project={project} />
          </section>
          <ProjectExample project={project} standalone />
        </div>
      </main>
      <footer>
        <a href="/">Hassan Warraich</a>
        <a className="text-link" href={projectPath(next)}>Next · {next.name} <ArrowUpRight size={18} /></a>
      </footer>
    </div>
  )
}

function ProjectDetail({ project, dismiss }: { project: Project; dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const node = dialog.current!
    node.showModal()
    return () => node.close()
  }, [])

  return (
    <dialog
      className="project-detail"
      aria-labelledby="project-title"
      ref={dialog}
      onCancel={(event) => {
        event.preventDefault()
        dismiss()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss()
      }}
    >
      <article>
        <button type="button" aria-label="Close project" className="close" onClick={dismiss}>
          <X />
        </button>
        <div className="overline">{project.category}</div>
        <h2 id="project-title">{project.name}</h2>
        <p>{project.story}</p>
        <ul className="stack">
          {project.stack.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
        <ProjectExample project={project} />
        <ProjectActions project={project} />
      </article>
    </dialog>
  )
}

export function Work() {
  const [list, setList] = useState(false)
  const [selected, setSelected] = useState<Project>()
  const trigger = useRef<HTMLAnchorElement | null>(null)

  useEffect(() => {
    const restore = () => {
      setSelected(projectAt(location.pathname) ?? projects.find(project => location.hash === '#work/' + project.id))
    }
    restore()
    window.addEventListener('hashchange', restore)
    window.addEventListener('popstate', restore)
    return () => {
      window.removeEventListener('hashchange', restore)
      window.removeEventListener('popstate', restore)
    }
  }, [])

  function changeLayout(next: boolean) {
    if (list === next) return
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setList(next)
      return
    }
    document.startViewTransition(() => flushSync(() => setList(next)))
  }

  function show(project: Project, event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    trigger.current = event.currentTarget
    history.pushState({ fromPortfolio: true }, '', projectPath(project))
    setSelected(project)
  }

  function dismiss() {
    if (history.state?.fromPortfolio) {
      history.back()
    } else {
      history.replaceState(null, '', '#projects')
      document.getElementById('projects')?.scrollIntoView()
      setSelected(undefined)
    }
  }

  useEffect(() => {
    if (!selected && trigger.current) trigger.current.focus({ preventScroll: true })
  }, [selected])

  return (
    <section className="wrap work" id="projects" aria-labelledby="work-heading">
      <div className="section-heading">
        <h2 id="work-heading">
          Selected work<sup>(0{projects.length})</sup>
        </h2>
        <div className="view-switch" role="group" aria-label="Project layout">
          <button
            type="button"
            aria-pressed={!list}
            aria-label="Grid view"
            onClick={() => changeLayout(false)}
          >
            <LayoutGrid size={17} />
            <span>Grid</span>
          </button>
          <button
            type="button"
            aria-pressed={list}
            aria-label="List view"
            onClick={() => changeLayout(true)}
          >
            <List size={19} />
            <span>List</span>
          </button>
        </div>
      </div>
      <div className={'projects' + (list ? ' is-list' : '')}>
        {projects.map((project, i) => (
          <a
            key={project.id}
            href={projectPath(project)}
            className="project"
            aria-haspopup="dialog"
            onClick={(event) => show(project, event)}
          >
            <span className="project-num">0{i + 1}</span>
            <Artwork project={project} />
            <span className="project-title" style={{ viewTransitionName: project.id + '-title' }}>
              {project.name}
            </span>
            <span className="project-pitch">{project.pitch}</span>
            <span className="open-icon" style={{ viewTransitionName: project.id + '-arrow' }}>
              <ArrowUpRight />
            </span>
          </a>
        ))}
      </div>
      {selected && <ProjectDetail key={selected.id} project={selected} dismiss={dismiss} />}
    </section>
  )
}
