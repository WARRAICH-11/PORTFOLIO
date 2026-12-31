import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { booking } from './links'

const sections = [
  ['projects', 'Work'],
  ['services', 'Services'],
  ['about', 'About'],
  ['contact', 'Contact'],
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('')
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const nodes = sections.map(([id]) => document.getElementById(id)!)
    function updateSection() {
      let active = ''
      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= window.innerHeight * 0.35) active = node.id
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2)
        active = 'contact'
      setCurrent(active)
    }
    updateSection()
    window.addEventListener('scroll', updateSection, { passive: true })
    window.addEventListener('resize', updateSection)
    return () => {
      window.removeEventListener('scroll', updateSection)
      window.removeEventListener('resize', updateSection)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function onEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', onEscape)
    return () => document.removeEventListener('keydown', onEscape)
  }, [open])

  return (
    <header
      className="masthead"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <div className="wrap nav-row">
        <a
          href="#hero"
          className="home"
          aria-label="Hassan Warraich, home"
          onClick={() => setOpen(false)}
        >
          <img src="/hw.svg" width="69" height="34" alt="" />
        </a>
        <a
          className="pill book"
          href={booking}
          target="_blank"
          rel="noreferrer"
          onClick={() => setOpen(false)}
        >
          Book a call <ArrowUpRight size={18} />
        </a>
        <button
          type="button"
          className="mobile-toggle"
          aria-expanded={open}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-controls="nav"
          ref={menuButton}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Main" className={open ? 'expanded' : ''}>
          {sections.map(([id, title]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={current === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {title}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
