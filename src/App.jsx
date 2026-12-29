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
  {
    title: 'Flower Identification using CNN',
    description:
      'An image classifier for 5 flower species with about 95% validation accuracy, 15% above the baseline through preprocessing, augmentation and hyperparameter tuning.',
    tags: ['Python', 'CNN', 'Machine Learning'],
  },
  {
    title: 'Quiz Application',
    description:
      'An Android quiz app with 50+ questions, 5+ interactive modules and real-time scoring, built on a modular architecture.',
    tags: ['Kotlin', 'Android'],
  },
]

const highlights = [
  { value: '48+', label: 'release builds qualified' },
  { value: '100+', label: 'bugs caught before release' },
  { value: '40%', label: 'faster regression runs' },
  { value: '90%', label: 'less manual configuration' },
]

const skills = {
  Testing: [
    'Manual & Automation Testing',
    'Functional',
    'Regression',
    'Integration',
    'End-to-End',
    'API Testing',
    'Performance',
    'SQL Validation',
    'Test Planning',
    'Defect Tracking',
    'Root-Cause Analysis',
  ],
  Programming: ['Python', 'C++', 'Kotlin', 'Bash', 'SQL'],
  'Tools & Frameworks': [
    'PyTest',
    'Playwright',
    'Selenium',
    'Postman',
    'Git',
    'GitHub',
    'GitLab CI/CD',
    'Docker',
    'AWS',
    'JIRA',
  ],
  'Systems & Practices': ['Linux', 'MySQL', 'Operating Systems', 'Computer Architecture', 'OOP', 'Agile/Scrum'],
}

const experience = [
  {
    role: 'QA Automation Engineer',
    company: 'Keysight Technologies, Kolkata',
    period: 'Oct 2024 – Sep 2026',
    points: [
      'Qualified 48+ release builds through end-to-end, smoke and integration testing.',
      'Built a configuration key generation tool that removed 90% of manual configuration updates and cut feature onboarding from hours to minutes.',
      'Validated 100+ automated test suites per release across 10+ Linux machines.',
      'Caught 100+ bugs before release and reported them clearly to development and business teams.',
      'Made the regression CLI configurable, reducing manual setup effort by 80%.',
      'Used GitHub Copilot and Claude to speed up writing and maintaining Python tests.',
    ],
  },
  {
    role: 'R&D Intern',
    company: 'Keysight Technologies, Kolkata',
    period: 'Jan 2024 – Jun 2024',
    points: [
      'Delivered 10+ Python automation features, reducing manual test execution effort by 35%.',
      'Designed REST API automation that eliminated manual execution for 50+ test scenarios.',
      'Cut execution time by 40% across 100+ test executions by streamlining validation workflows.',
    ],
  },
]

const education = [
  {
    title: 'B.Tech in Computer Science',
    detail: 'Sikkim Manipal Institute of Technology · Aug 2020 – Jul 2024 · CGPA 8.68/10',
  },
  { title: 'Certification', detail: 'Machine Learning and Deep Learning Bootcamp in Python' },
  {
    title: 'Leadership',
    detail: 'Coordinated 20+ campus recruitment drives for 100+ students with the Training & Placement Cell.',
  },
  {
    title: 'Volunteering',
    detail: '10+ NSS initiatives, including health awareness campaigns and blood donation drives.',
  },
  { title: 'Languages', detail: 'English, Nepali, Hindi' },
]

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
          <a href="#experience">Experience</a>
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
            <p>
              I'm a QA engineer with nearly 2 years of experience in manual and automated testing:
              functional, regression, integration, API and end-to-end. I work mainly with Python,
              PyTest, Playwright, Selenium, Postman and CI/CD.
            </p>
            <ul className="stats">
              {highlights.map((h) => (
                <li key={h.label}>
                  <strong className="gradient-text">{h.value}</strong>
                  <span>{h.label}</span>
                </li>
              ))}
            </ul>
            {Object.entries(skills).map(([group, items]) => (
              <div className="skill-group" key={group}>
                <h3>{group}</h3>
                <ul className="chips">
                  {items.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <div className="timeline">
            {experience.map((job) => (
              <article className="glass panel" key={job.role}>
                <h3>{job.role}</h3>
                <p>{job.company} · {job.period}</p>
                <ul>
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </article>
            ))}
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

        <section id="education">
          <h2>Education &amp; More</h2>
          <dl className="glass panel facts">
            {education.map((e) => (
              <div key={e.title}>
                <dt>{e.title}</dt>
                <dd>{e.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <div className="glass panel contact">
            <p>Have a role or a project in mind? Reach me at</p>
            <a className="btn btn-primary" href="mailto:rpratima.work@gmail.com">rpratima.work@gmail.com</a>
            <div className="actions">
              <a className="btn" href="https://www.linkedin.com/in/pratima-rijal-10660a237">LinkedIn</a>
              <a className="btn" href="https://github.com/rpratimawork">GitHub</a>
              <a className="btn" href="tel:+919064736255">+91 90647 36255</a>
            </div>
            <p className="location">Naxalbari, West Bengal, India</p>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} Pratima Rijal</footer>
    </>
  )
}
