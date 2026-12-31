import { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight, Globe, Plus } from 'lucide-react'
import { CopyEmail } from './Hero'
import { booking, email, github, gitlab, linkedin } from './links'

const services = [
  {
    title: 'AI search & assistants',
    description:
      'I connect a chat interface to your documents or product data. We test it against questions your team hears every week, including the ones it should leave to a person.',
    tools: 'OpenAI, embeddings, retrieval-augmented generation (RAG), evaluations',
  },
  {
    title: 'Web apps & SaaS',
    description:
      'I take a product from a first working screen to a deployed app. That includes sign-in, permissions, the database and the API behind each interaction.',
    tools: 'React, TypeScript, Tailwind CSS, Node.js, Python, SQL, Firebase',
  },
  {
    title: 'Workflow automation',
    description:
      'If someone on your team moves data between systems by hand, I can connect those systems, automate the routine steps and flag exceptions for review.',
    tools: 'REST APIs, webhooks, queues, data pipelines, Shopify',
  },
  {
    title: 'Performance & reliability',
    description:
      'I trace slow requests and recurring failures, fix the bottlenecks and set up monitoring so your team can spot regressions after a release.',
    tools: 'Profiling, caching, logging, Docker, CI/CD',
  },
]

export function Services() {
  return (
    <section className="wrap split services" id="services" aria-labelledby="services-heading">
      <h2 id="services-heading">Services</h2>
      <div id="skills">
        {services.map(({ title, description, tools }, i) => (
          <details key={title} open={i === 0}>
            <summary>
              <span className="index">0{i + 1}</span>
              {title}
              <Plus />
            </summary>
            <div className="service-body">
              <p>{description}</p>
              <p className="tools">{tools}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

function LocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Karachi',
      hour: 'numeric',
      minute: '2-digit',
    })
    const tick = () => setTime(format.format(new Date()))
    tick()
    const interval = setInterval(tick, 10000)
    return () => clearInterval(interval)
  }, [])
  return (
    <p className="local-time">
      <Globe size={17} /> Pakistan {time && '· ' + time + ' PKT'}
    </p>
  )
}

export function About() {
  return (
    <section className="wrap split about" id="about" aria-labelledby="about-heading">
      <div>
        <h2 id="about-heading">About me</h2>
        <LocalTime />
      </div>
      <div>
        <p className="statement">
          I’m Hassan, a software engineer at{' '}
          <a className="underlined" href="https://ironcordlabs.com/" rel="noreferrer" target="_blank">
            Iron Cord Labs
          </a>
          . I work across the interface, the API and the data behind it.
        </p>
        <p>
          My first question is usually “Can you show me how you do this today?” Seeing the spreadsheet,
          the support thread or the half-built prototype helps me find the smallest useful thing we can
          put in someone’s hands.
        </p>
        <p>
          From there, I work in short iterations. You get a working build to review, then the code and
          documentation your team needs to take it forward.
        </p>
        <div className="actions profile-links">
          <a className="text-link" href={github} target="_blank" rel="noreferrer">
            My work on GitHub <ArrowUpRight size={18} />
          </a>
          <a className="text-link" href={linkedin} target="_blank" rel="noreferrer">
            Connect on LinkedIn <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-content">
          <div>
            <h2>
              Let’s talk<i>.</i>
            </h2>
            <p>Send me a rough idea, a deadline or a link to what you have so far.</p>
          </div>
          <div className="reach">
            <a className="pill" href={booking} target="_blank" rel="noreferrer">
              Book a 30-minute call <ArrowUpRight size={18} />
            </a>
            <a href={'mailto:' + email} className="mail">
              {email}
            </a>
            <CopyEmail />
          </div>
        </div>
        <div className="end">
          <span>© Hassan Warraich</span>
          <a href={linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={15} />
          </a>
          <a href={github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={15} />
          </a>
          <a href={gitlab} target="_blank" rel="noreferrer">
            GitLab <ArrowUpRight size={15} />
          </a>
          <a href="#hero">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  )
}
