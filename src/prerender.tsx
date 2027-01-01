import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import App from './App'
import { projectPath, projects, type Project } from './site/projects'
import { github, gitlab, linkedin } from './site/links'

const origin = 'https://warraich-11.is-a.dev'
const home = origin + '/'
const author = {
  '@type': 'Person',
  '@id': home + '#hassan',
  name: 'Hassan Warraich',
  url: home,
  image: home + 'images/hassan.webp',
  jobTitle: 'AI Engineer and Full-Stack Developer',
  worksFor: { '@type': 'Organization', name: 'Iron Cord Labs', url: 'https://ironcordlabs.com/' },
  sameAs: [github, linkedin, gitlab],
}

function Metadata({ project }: { project?: Project }) {
  const url = project ? origin + projectPath(project) : home
  const title = project
    ? project.name + ' — ' + project.category + ' | ' + author.name
    : 'Hassan Warraich — AI Engineer & Full-Stack Developer'
  const description = project
    ? project.name + ' by Hassan Warraich. ' + project.pitch + ' Built with ' + project.stack.join(', ') + '.'
    : 'Hassan Warraich builds AI assistants, offline speech tools and web apps. Explore VISION, DISARGENCY and other projects, or book a call.'
  const banner = project && (project.id === 'vision' || project.id === 'disargency')
  const image = banner ? home + 'images/' + project.id + '.webp' : home + 'images/hassan-warraich.jpg'
  const imageAlt = banner ? project.name + ' — ' + project.category : author.name + ', ' + author.jobTitle
  const page = project
    ? {
        '@type': 'WebPage',
        mainEntity: {
          '@type': project.repository ? 'SoftwareSourceCode' : 'CreativeWork',
          name: project.name,
          description: project.pitch,
          author,
          codeRepository: project.repository,
          url: project.link || url,
        },
      }
    : {
        '@type': 'ProfilePage',
        mainEntity: author,
        hasPart: projects.map(item => ({
          '@type': 'WebPage', name: item.name, url: origin + projectPath(item),
        })),
      }
  const structured = {
    '@context': 'https://schema.org',
    ...page,
    name: title,
    description,
    url,
    isPartOf: { '@type': 'WebSite', name: author.name, url: home },
  }

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {!project && <link rel="preload" href="/images/hassan.webp" as="image" type="image/webp" {...{fetchpriority: 'high'}} />}
      <meta property="og:site_name" content={author.name} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content={banner ? '2172' : '1200'} />
      <meta property="og:image:height" content={banner ? '724' : '630'} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(structured).replace(/</g, '\\u003c'),
      }} />
    </>
  )
}

const template = await readFile('dist/index.html', 'utf8')
const pages = [undefined, ...projects]
const urls = []
for (const project of pages) {
  const path = project ? projectPath(project) : '/'
  const markup = renderToString(<App project={project} />)
  const metadata = renderToStaticMarkup(<Metadata project={project} />)
  const html = template
    .replace(/<title>.*?<\/title>/, () => metadata)
    .replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>')
  await mkdir('dist' + path, { recursive: true })
  await writeFile('dist' + path + 'index.html', html)
  urls.push('  <url><loc>' + origin + path + '</loc></url>')
}

await writeFile('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  '',
].join('\n'))
