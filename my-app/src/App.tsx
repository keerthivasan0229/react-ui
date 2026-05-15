import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom'
import './App.css'

function Home() {
  return (
    <main>
      <header className="hero-section">
        <p className="eyebrow">React Web Page</p>
        <h1>Welcome to Your Simple React Page</h1>
        <p className="hero-copy">
          A clean, responsive home page built with Vite + React Router. Use
          <code>/home</code> and <code>/about</code> in the browser URL.
        </p>
        <a className="cta-button" href="#features">
          See features
        </a>
      </header>

      <section id="features" className="features-grid">
        <article className="feature-card">
          <h2>Fast setup</h2>
          <p>Start editing immediately with Vite hot module replacement.</p>
        </article>
        <article className="feature-card">
          <h2>Modern UI</h2>
          <p>Simple styling and a responsive layout for desktop and mobile.</p>
        </article>
        <article className="feature-card">
          <h2>Easy to extend</h2>
          <p>Add new sections, components, or pages in just a few minutes.</p>
        </article>
      </section>

      <section className="about-section">
        <div>
          <h2>About this page</h2>
          <p>
            This starter page is a good foundation for a portfolio, product demo,
            or small business website. It uses React components and CSS variables
            for modern styling.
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
          This site uses React Router to show two separate pages. The React
          app loads once, and navigation is handled client-side.
        </p>
      </section>

      <section className="page-section">
        <h2>How it works</h2>
        <ul>
          <li>
            Visiting <code>/home</code> renders the home page content.
          </li>
          <li>
            Visiting <code>/about</code> renders this about page.
          </li>
          <li>
            The root path <code>/</code> redirects to <code>/home</code>.
          </li>
        </ul>
      </section>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <nav className="top-nav">
          <NavLink to="/home" className="nav-link">
            Home
          </NavLink>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
        </nav>

        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>

        <footer className="footer">
          <p>Built with React + Vite in the `my-app` workspace.</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
