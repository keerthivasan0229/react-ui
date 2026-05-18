import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'
import './App.css'

const serviceCards = [
  {
    title: 'Creative design',
    description: 'A bold, polished interface with clear visuals and strong brand presence.',
  },
  {
    title: 'Frontend build',
    description: 'React + Vite powered pages that load fast and feel smooth on every device.',
  },
  {
    title: 'SEO-ready copy',
    description: 'A structure that is easy to customize for a portfolio, product, or agency site.',
  },
]

const testimonials = [
  {
    quote: 'The new design feels like a fresh website — modern, bright, and much more engaging.',
    author: 'A satisfied visitor',
  },
  {
    quote: 'This page now communicates a stronger brand with better structure and cleaner visuals.',
    author: 'Creative lead',
  },
]

function Home() {
  return (
    <main>
      <section className="hero-section">
        <div>
          <span className="hero-badge">Fresh web page redesign</span>
          <h1>Make your next web page look premium and modern</h1>
          <p className="hero-copy">
            This version uses bold gradients, distinct section cards, and clear calls
            to action to feel like a completely different site than a starter template.
          </p>
          <div className="hero-actions">
            <a className="cta-button" href="#services">
              See services
            </a>
            <a className="ghost-button" href="#testimonials">
              View reviews
            </a>
          </div>
        </div>
        <div className="hero-image-shell">
          <div className="hero-image-card">
            <p className="hero-image-label">Live preview</p>
            <div className="hero-image-panel">
              <span className="panel-dot"></span>
              <span className="panel-dot"></span>
              <span className="panel-dot"></span>
              <div className="hero-panel-copy">
                <h2>Keerthivasan</h2>
                <p>Designing next-level web pages with a clean experience and modern style.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="section-heading">
          <span className="section-tag">What makes it different</span>
          <h2>Features for a stronger web presence</h2>
          <p>Choose a page design that stands out with meaningful content, polished cards, and visual rhythm.</p>
        </div>

        <div className="service-grid">
          {serviceCards.map((service) => (
            <article key={service.title} className="service-card">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="testimonials" className="testimonial-section">
        <div className="section-heading">
          <span className="section-tag">Real feedback</span>
          <h2>Visitors feel the upgrade</h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <article key={item.author} className="testimonial-card">
              <p>“{item.quote}”</p>
              <span>{item.author}</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

function About() {
  return (
    <main className="page-shell">
      <section className="page-section intro-panel">
        <h1>About this page</h1>
        <p className="page-copy">
          The refreshed layout now feels like a distinctive landing page rather than
          a generic starter app. It uses layered elements, cards, and accent palettes
          that give it a premium look and a stronger visual identity.
        </p>
      </section>

      <section className="page-section feature-grid">
        <article>
          <h2>Modern layout</h2>
          <p>Different sections, visible hierarchy, and a balanced page flow make content easier to scan.</p>
        </article>
        <article>
          <h2>Responsive design</h2>
          <p>All page sections collapse gracefully for mobile while preserving the strong visual style.</p>
        </article>
        <article>
          <h2>Easy branding</h2>
          <p>You can replace the colors, hero text, and cards to match a portfolio, product, or agency brand.</p>
        </article>
      </section>

      <section className="page-section">
        <h2>How it works</h2>
        <ul>
          <li>Visit <code>/home</code> for the redesigned landing page.</li>
          <li>Visit <code>/about</code> for the project story and feature list.</li>
          <li>Visit <code>/contact</code> to show a polished contact summary.</li>
        </ul>
      </section>
    </main>
  )
}

function Contact() {
  return (
    <main className="page-shell contact-shell">
      <section className="page-section contact-top">
        <h1>Contact</h1>
        <p className="page-copy">
          Ready to make your page more attractive? Use this template as a new starting point
          and swap in your own brand, portfolio items, or product details.
        </p>
      </section>

      <section className="contact-grid">
        <article className="contact-card">
          <h2>Email</h2>
          <p>keerthivasan@example.com</p>
        </article>
        <article className="contact-card">
          <h2>Location</h2>
          <p>Worldwide web design and development from a polished React starter.</p>
        </article>
        <article className="contact-card">
          <h2>Next step</h2>
          <p>Add your own case studies, testimonials, or project gallery here.</p>
        </article>
      </section>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <nav className="top-nav">
          <NavLink to="/home" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Contact
          </NavLink>
        </nav>

        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>

        <footer className="footer">
          <p>Built with React + Vite and styled for a stronger web presence.</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
