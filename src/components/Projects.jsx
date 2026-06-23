import { useReveal } from "../hooks/useReveal.js";
import { projects } from "../data/resume.js";

function ProjectCard({ project, index }) {
  const ref = useReveal();
  const reversed = index % 2 === 1;

  return (
    <article
      ref={ref}
      className={`project-card reveal ${reversed ? "project-card-reverse" : ""}`}
    >
      <div className={`project-visual project-visual-${project.accent}`}>
        <span className="project-visual-index">0{index + 1}</span>
        <span className="project-visual-title">{project.title}</span>
        <div className="project-visual-window">
          <div className="project-visual-dots">
            <span /> <span /> <span />
          </div>
          <div className="project-visual-lines">
            {project.stack.slice(0, 4).map((s) => (
              <div className="project-visual-line" key={s}>
                <span>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="project-body">
        <p className="project-subtitle">{project.subtitle}</p>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <ul className="project-features">
          {project.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>


        <div className="project-links">
          <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
            Code on GitHub
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary">
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const headRef = useReveal();
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div ref={headRef} className="reveal section-head">
          <p className="eyebrow">Featured projects</p>
          <h2>Things I've built.</h2>
          <p>
            Three projects spanning full-stack web apps and applied machine learning.
          </p>
        </div>

        <div className="project-list">
          {projects.map((p, i) => (
            <ProjectCard project={p} index={i} key={p.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
