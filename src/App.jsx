// Add a `link` URL to a project to show its "Learn more" link
const projects = [
  {
    title: 'Portfolio UI Test Suite',
    description:
      'Automated pytest and Playwright tests for this site, covering navigation, links, responsive layout and accessibility. GitHub Actions publishes the site only when they all pass.',
    link: 'https://github.com/rpratimawork/portfolio',
    tags: ['pytest', 'Playwright', 'GitHub Actions'],
    featured: true,
  },
  { title: 'Project Two', description: 'A short description of your second project.' },
  { title: 'Project Three', description: 'A short description of your third project.' },
]

const skills = ['JavaScript', 'React', 'HTML & CSS', 'Git']

export default function App() {
  return (
    <>
      <header className="nav">
        <strong className="brand">
          <span className="logo" aria-hidden="true">PR</span>
          Pratima Rijal
        </strong>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">QA Automation Engineer</p>
          <h1>Hi, I'm <span className="gradient-text">Pratima Rijal</span></h1>
          <p className="tagline">I build automated tests that help teams ship with confidence.</p>
          <div className="actions">
            <a className="btn btn-primary" href="#projects">View my work</a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
        </section>

        <section id="about">
          <h2>About</h2>
          <div className="glass panel">
            <p>Write a short bio here about who you are and what you do.</p>
            <ul className="chips">
              {skills.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="grid">
            {projects.map((p) => (
              <article className={p.featured ? 'glass card featured' : 'glass card'} key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                {p.tags && (
                  <ul className="chips">
                    {p.tags.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                )}
                {p.link && <a href={p.link}>Learn more →</a>}
              </article>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <div className="glass panel contact">
            <p>Have a role or a project in mind? Reach me at</p>
            <a className="btn btn-primary" href="mailto:you@example.com">you@example.com</a>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} Pratima Rijal</footer>
    </>
  )
}
