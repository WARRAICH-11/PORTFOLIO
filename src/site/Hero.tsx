import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Check, Copy } from 'lucide-react'
import { email } from './links'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function CopyEmail() {
  const [state, setState] = useState<'idle' | 'copied' | 'manual'>('idle')
  useEffect(() => {
    if (state !== 'copied') return
    const timer = window.setTimeout(() => setState('idle'), 2400)
    return () => window.clearTimeout(timer)
  }, [state])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setState('copied')
    } catch {
      setState('manual')
    }
  }

  return (
    <span className="copy-email" aria-live="polite">
      {state === 'manual' ? (
        <input
          readOnly
          aria-label="Email address, select to copy"
          value={email}
          onFocus={(event) => event.target.select()}
          autoFocus
        />
      ) : (
        <button type="button" onClick={copy}>
          {state === 'copied' ? <Check size={18} /> : <Copy size={17} />}
          {state === 'copied' ? 'Email copied' : 'Copy email'}
        </button>
      )}
    </span>
  )
}

function Autograph() {
  return (
    <svg
      aria-hidden="true"
      className="autograph"
      viewBox="0 0 284 117"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.6"
    >
      <path
        pathLength="1"
        d="M9 50C41 23 82 -4 73 13C61 38 17 95 17 90C17 82 51 30 60 29M18 73C34 67 94 43 122 39M120 11C110 21 51 109 71 97C85 87 98 62 106 51"
      />
      <path
        pathLength="1"
        d="M125 56C127 50 118 52 109 60C97 71 95 82 104 76L129 55C122 65 110 87 140 64C161 47 158 46 153 47C149 47 139 57 143 62C153 77 118 88 138 75Q148 68 164 59C178 51 185 39 174 46C162 53 170 59 169 65C168 72 150 80 157 73L180 61M204 48C199 38 170 67 179 67Q184 68 204 46C194 63 194 73 221 47C232 34 209 66 215 61C222 54 246 30 238 45C223 74 267 39 276 37"
      />
      <path pathLength="1" d="M83 101Q157 77 263 68Q223 71 145 94" />
    </svg>
  )
}

function Portrait() {
  const stage = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return
    const node = stage.current!
    const hero = node.closest('section')!
    let frame = 0
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const x = event.clientX / window.innerWidth - 0.5
      node.style.setProperty('--pan', x * 20 + 'px')
    }
    const center = () => node.style.removeProperty('--pan')
    const paint = () => {
      frame = 0
      const bounds = node.getBoundingClientRect()
      const offset = Math.min(Math.max(-bounds.top / bounds.height, 0), 1)
      node.style.setProperty('--lift', offset * 18 + '%')
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        schedule()
        window.addEventListener('scroll', schedule, { passive: true })
      } else {
        window.removeEventListener('scroll', schedule)
      }
    })
    observer.observe(node)
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', center)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', center)
      center()
      node.style.removeProperty('--lift')
    }
  }, [reduced])

  return (
    <div className="portrait" ref={stage}>
      <div className="sun" />
      <img
        src="/images/hassan.webp"
        alt="Hassan Warraich in a snow-dusted jacket"
        width="1254"
        height="1254"
      />
      <Autograph />
    </div>
  )
}

export function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="name">
      <div className="wrap hero-inner">
        <div className="intro">
          <p className="availability">
            <span />
            Available for projects
          </p>
          <h1 id="name">
            <span>
              <span>Hassan</span>
            </span>{' '}
            <span>
              <span>
                Warraich<i>.</i>
              </span>
            </span>
          </h1>
          <div className="intro-body">
            <p className="role">AI Engineer &amp; Full-Stack Developer</p>
            <p className="summary">
              I build web apps and AI assistants that help teams search documents and answer customer
              questions.
            </p>
            <div className="actions">
              <a className="pill work-link" href="#projects">
                View work <ArrowDown size={18} />
              </a>
              <CopyEmail />
            </div>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  )
}
