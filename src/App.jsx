// Add a `link` URL to a project to show its "Learn more" link
const projects = [
  {
    title: 'Portfolio UI Test Suite',
    description:
      'Automated pytest and Playwright tests for this site, covering navigation, links, responsive layout and accessibility. GitHub Actions publishes the site only when they all pass.',
    link: 'https://github.com/rpratimawork/portfolio',
  },
  { title: 'Project Two', description: 'A short description of your second project.' },
  { title: 'Project Three', description: 'A short description of your third project.' },
]

const skills = ['JavaScript', 'React', 'HTML & CSS', 'Git']

export default function App() {
  return (
    <>
      <header className="nav">
        <strong>Pratima Rijal</strong>
        <nav>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>Hi, I'm Pratima Rijal</h1>
          <p>Welcome to my portfolio. I build things for the web.</p>
          <a className="btn" href="#projects">View my work</a>
        </section>

        <section id="about">
          <h2>About</h2>
          <p>Write a short bio here about who you are and what you do.</p>
          <ul className="skills">
            {skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="grid">
            {projects.map((p) => (
              <article className="card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                {p.link && <a href={p.link}>Learn more →</a>}
              </article>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>Reach me at <a href="mailto:you@example.com">you@example.com</a></p>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} Pratima Rijal</footer>
    </>
  )
}
