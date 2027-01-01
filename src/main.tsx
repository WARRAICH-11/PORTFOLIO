import { createRoot, hydrateRoot } from 'react-dom/client'
import { projectAt } from './site/projects'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = <App project={projectAt(location.pathname)} />
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
