import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'
import './App.css'

const featureData = [
  {
    title: 'Fast setup',
    description: 'Start editing immediately with Vite hot module replacement.',
  },
  {
    title: 'Modern UI',
    description: 'Simple styling and a responsive layout for desktop and mobile.',
  },
  {
    title: 'Easy to extend',
    description: 'Add new sections, components, or pages in just a few minutes.',
  },
]

const stats = [
  { value: '100%', label: 'Client satisfaction' },
  { value: '3x', label: 'Faster workflow' },
  { value: '24/7', label: 'Reliable support' },
]

const services = [
  {
    title: 'Web design',
    description: 'Create a clean user experience that looks great across devices.',
  },
  {
    title: 'React development',
    description: 'Build fast, maintainable interfaces with modern React patterns.',
  },
  {
    title: 'Deployment',
    description: 'Prepare your app for production with optimized builds and preview.',
  },
]

function Home() {
  return (
    <main>
      <header className="hero-section">
        <p className="eyebrow">React Web Page</p>
        <h1>Welcome to Your Keerthivasan Page</h1>
        <p className="hero-copy">
          A clean, responsive home page built with Vite + React Router. This
          starter lets you expand into a portfolio, product demo, or company site.
        </p>
        <a className="cta-button" href="#features">
          Explore the page
        </a>
      </header>

      <section id="features" className="features-grid">
        {featureData.map((feature) => (
          <article key={feature.title} className="feature-card">
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      <section className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <span>{stat.value}</span>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="about-section">
        <div>
          <h2>About this page</h2>
          <p>
            This starter page is a strong foundation for a portfolio or small
            business website. It uses modern React components, clean semantic
            markup, and responsive CSS for a polished presentation.
          </p>
        </div>
        <div className="about-actions">
          <a href="https://react.dev/" target="_blank" rel="noreferrer">
            Learn React
          </a>
          <a href="https://vite.dev/" target="_blank" rel="noreferrer">
            Learn Vite
          </a>
        </div>
      </section>
    </main>
  )
}

function About() {
  return (
    <main className="page-shell">
      <section className="page-section">
        <h1>About this app</h1>
        <p className="page-copy">
          This site uses React Router to show separate content without full page
          reloads. It is built for easy customization and clean, modern styling.
        </p>
      </section>

      <section className="page-section services-grid">
        {services.map((service) => (
          <article key={service.title} className="feature-card">
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </article>
        ))}
      </section>

      <section className="page-section">
        <h2>How it works</h2>
        <ul>
          <li>
            Visiting <code>/home</code> renders the home page with cards and stats.
          </li>
          <li>
            Visiting <code>/about</code> renders this improved app overview page.
          </li>
          <li>
            The root path <code>/</code> redirects to <code>/home</code> automatically.
          </li>
        </ul>
      </section>
    </main>
  )
}

function Contact() {
  return (
    <main className="page-shell">
      <section className="page-section">
        <h1>Contact</h1>
        <p className="page-copy">
          Want to enhance your website even further? Use this template to add
          real content, styling, and interactive sections for your visitors.
        </p>
      </section>

      <section className="page-section contact-grid">
        <article className="contact-card">
          <h2>Email</h2>
          <p>keerthivasan@example.com</p>
        </article>
        <article className="contact-card">
          <h2>Location</h2>
          <p>Building modern web pages from this React + Vite starter.</p>
        </article>
        <article className="contact-card">
          <h2>Next step</h2>
          <p>Add your own sections like projects, testimonials, and services.</p>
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
          <NavLink
            to="/home"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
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
          <p>Built with React + Vite and ready for your next webpage update.</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
