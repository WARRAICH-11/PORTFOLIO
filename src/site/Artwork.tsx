import { NavigatorMap, SolarLandscape } from './ProjectScenes'
import type { Project } from './projects'

// A continuous bundle of paths, drawn once for each artwork instance.
function Waves() {
  const ribbons = Array.from({ length: 104 }, (_, index) => {
    const n = index / 104
    return (
      <path
        key={index}
        stroke={`hsl(${228 - n * 26} 100% ${50 + n * 35}%)`}
        d={`M-60 ${70 + n * 245} C 85 ${-180 + n * 490}, 125 ${655 - n * 448}, 390 ${380 - 100 * n}
          S 640 ${-210 + 410 * n}, 900 ${90 + 290 * n}`}
      />
    )
  })
  return (
    <svg
      className="art-bg"
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      opacity=".82"
      strokeWidth=".85"
    >
      {ribbons}
    </svg>
  )
}

function Bullion() {
  return (
    <svg className="art-bg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <linearGradient id="gold" gradientTransform="rotate(24 .5 .5)">
          <stop stopColor="#422413" />
          <stop offset=".12" stopColor="#daa252" />
          <stop offset=".23" stopColor="#ffefc3" />
          <stop offset=".32" stopColor="#996226" />
          <stop offset=".51" stopColor="#42240b" />
          <stop offset=".72" stopColor="#f5bd68" />
          <stop offset=".83" stopColor="#fff3c5" />
          <stop offset="1" stopColor="#6e4928" />
        </linearGradient>
      </defs>
      <g transform="translate(402 249)" stroke="url(#gold)" strokeWidth="5">
        {Array.from({ length: 38 }, (_, i) => (
          <ellipse key={i} rx={284 + 5 * i} ry={175 + 4.5 * i} transform={`rotate(${i * 1.6 - 57})`} />
        ))}
      </g>
    </svg>
  )
}

export function Artwork({ project }: { project: Project }) {
  return (
    <span
      aria-hidden="true"
      className={'artwork ' + project.id}
      style={{ viewTransitionName: project.id + '-cover' }}
    >
      {(project.id === 'vision' || project.id === 'disargency') && (
        <img
          className="art-bg"
          src={'/images/' + project.id + '.webp'}
          width="2172"
          height="724"
          loading="lazy"
          alt=""
        />
      )}
      {project.id === 'convobrain' && <Waves />}
      {project.id === 'neurocalm' && (
        <img
          className="art-bg"
          src="/images/forest.webp"
          width="1100"
          height="733"
          loading="lazy"
          alt=""
        />
      )}
      {project.id === 'pilot' && (
        <span className="art-bg flight">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} />
          ))}
        </span>
      )}
      {project.id === 'goldtrack' && <Bullion />}
      {project.id === 'navigator' && <NavigatorMap />}
      {project.id === 'solarspark' && <SolarLandscape />}
      {project.id === 'disargency' && <span className="field-title">DISARGENCY</span>}
      {project.id !== 'vision' && project.id !== 'disargency' && <Wordmark project={project} />}
    </span>
  )
}

function Wordmark({ project }: { project: Project }) {
  return (
    <span className="wordmark">
      <svg viewBox="0 0 60 60" fill="currentColor">
        {project.id === 'convobrain' && (
          <g fill="none" stroke="currentColor" strokeWidth="5">
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                strokeLinejoin="round"
                strokeLinecap="round"
                transform={`translate(${i * 10} ${i * 8})`}
                d="M27 7H13a7 7 0 0 0-7 7v15a7 7 0 0 0 7 7h16a7 7 0 0 0 7-7V13a6 6 0 0 0-6-6h-3Z"
              />
            ))}
          </g>
        )}
        {project.id === 'neurocalm' && (
          <g fill="none" stroke="currentColor" strokeWidth="2.3">
            {[-62, -31, 0, 31, 62].map((i) => (
              <ellipse key={i} cx="30" cy="27" rx="11" ry="20" transform={`rotate(${i} 30 40)`} />
            ))}
          </g>
        )}
        {project.id === 'navigator' && (
          <g stroke="#dcff98" strokeWidth="3">
            <circle cx="30" cy="30" r="25" fill="none" />
            <path fill="#dcff98" d="M45 15 35 35 15 45 25 25Z" />
            <circle cx="30" cy="30" r="5" fill="#391d64" />
          </g>
        )}
        {project.id === 'solarspark' && (
          <g fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round">
            <circle cx="30" cy="30" r="12" />
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M30 3v6" transform={`rotate(${i * 30} 30 30)`} />
            ))}
          </g>
        )}
        {project.id === 'pilot' && <path d="M1 26 58 4 38 56 25 38 49 13 18 33zM19 37 27 42 19 52z" />}
        {project.id === 'goldtrack' && (
          <path d="M3 46 19 14h11L14 46zm16 0 16-32h10L29 46zm15 0 11-22 11 22z" />
        )}
      </svg>
      {project.name}
    </span>
  )
}
