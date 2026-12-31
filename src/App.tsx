import { Navigation } from './site/Navigation'
import { Hero } from './site/Hero'
import { Work } from './site/Work'
import { About, Contact, Services } from './site/Profile'

export default function App() {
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
