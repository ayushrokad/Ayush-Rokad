import { portfolioData } from '@/data/portfolio';

export function MinimalPortfolio() {
  const { hero, projects, experience, capabilities, toolkit, education, contact } =
    portfolioData;

  return (
    <main id="main-content" className="site-shell content">
      <section id="home" className="intro-section" aria-labelledby="intro-title">
        <h1 id="intro-title">Hi, I'm Ayush.</h1>
        <p>{hero.intro}</p>
        <p>{hero.recentWork}</p>
        <p>{hero.availability}</p>
      </section>

      <section id="projects" className="content-section" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-item" key={project.id}>
              <div className="item-heading">
                <div className="item-title-group">
                  <span className="item-number">{project.number}</span>
                  <h3>{project.title}</h3>
                </div>
                <span className="item-period">{project.period}</span>
              </div>
              <p className="item-context">{project.company} · {project.type}</p>
              <p>{project.description}</p>
              <p className="contribution">
                <strong>Contribution:</strong> {project.contribution}
              </p>
              <p className="project-status">{project.status}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="content-section" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-item" key={item.company}>
              <div className="item-heading">
                <h3>{item.company}</h3>
                <span className="item-period">{item.period}</span>
              </div>
              <p className="item-role">{item.role}</p>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="focus" className="content-section" aria-labelledby="focus-title">
        <h2 id="focus-title">What I work on</h2>
        <p className="plain-list">{capabilities.join(' · ')}</p>
      </section>

      <section id="tools" className="content-section" aria-labelledby="tools-title">
        <h2 id="tools-title">Tools</h2>
        <div className="tool-groups">
          {toolkit.groups.map((group) => (
            <div className="tool-row" key={group.label}>
              <h3>{group.label}</h3>
              <p>{group.tools.join(' · ')}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="education" className="content-section education-section" aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <div className="item-heading">
          <h3>{education.degree}</h3>
          <span className="item-period">{education.institution}</span>
        </div>
      </section>

      <section id="contact" className="content-section contact-section" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <p>{contact.intro}</p>
        <a className="email-link" href={`mailto:${contact.email}`}>
          {contact.email} <span aria-hidden="true">↗</span>
        </a>
        <p className="availability-note">{contact.availability}</p>
      </section>

      <footer className="site-footer">
        <div className="footer-primary">
          <strong>Ayush Rokad</strong>
          <span>UI/UX &amp; Product Designer</span>
          <span>Surat, Gujarat, India</span>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="https://www.linkedin.com/in/ayushrokad/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/ayushrokad" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="/Ayush_Rokad_Resume.pdf" target="_blank" rel="noreferrer">Download résumé ↗</a>
          <a href="#home">Back to top ↑</a>
        </nav>
        <p className="copyright">© {new Date().getFullYear()} Ayush Rokad</p>
      </footer>
    </main>
  );
}
