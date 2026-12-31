import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { ArrowUpRight, LayoutGrid, List, X } from 'lucide-react'
import { Artwork } from './Artwork'
import { projects, type Project } from './projects'
import { email } from './links'

function ProjectDetail({ project, dismiss }: { project: Project; dismiss: () => void }) {
  const [choice, setChoice] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const sample = project.example.choices[choice]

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
        <div className="example">
          <p className="overline">Interactive example · Sample data</p>
          <h3>{project.example.title}</h3>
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
      </article>
    </dialog>
  )
}

export function Work() {
  const [list, setList] = useState(false)
  const [selected, setSelected] = useState<Project>()
  const trigger = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const restore = () => {
      setSelected(projects.find((project) => location.hash === '#work/' + project.id))
    }
    restore()
    window.addEventListener('hashchange', restore)
    return () => window.removeEventListener('hashchange', restore)
  }, [])

  function changeLayout(next: boolean) {
    if (list === next) return
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setList(next)
      return
    }
    document.startViewTransition(() => flushSync(() => setList(next)))
  }

  function show(project: Project, button: HTMLButtonElement) {
    trigger.current = button
    history.pushState({ fromPortfolio: true }, '', '#work/' + project.id)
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
          <button
            key={project.id}
            type="button"
            className="project"
            aria-haspopup="dialog"
            onClick={(event) => show(project, event.currentTarget)}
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
          </button>
        ))}
      </div>
      {selected && <ProjectDetail key={selected.id} project={selected} dismiss={dismiss} />}
    </section>
  )
}
