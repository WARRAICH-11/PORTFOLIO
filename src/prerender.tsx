import { renderToString } from 'react-dom/server'
import { readFile, writeFile } from 'node:fs/promises'
import App from './App'

const page = 'dist/index.html'
const html = await readFile(page, 'utf8')
const markup = renderToString(<App />)
await writeFile(
  page,
  html.replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`),
)
