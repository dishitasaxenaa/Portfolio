import { useReveal } from "../hooks/useReveal.js";
import { profile } from "../data/resume.js";

export default function Contact() {
  const ref = useReveal();
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div ref={ref} className="reveal contact-panel">
          <div className="contact-blob" aria-hidden="true" />
          <p className="eyebrow contact-eyebrow">Contact</p>
          <h2 className="contact-title">Let's build something worth shipping.</h2>
          <p className="contact-copy">
            I'm actively looking for software development, frontend, and
            full-stack internships. If there's a team that needs an extra pair
            of hands and a fast learner, I'd love to hear from you.
          </p>

          <div className="contact-actions">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              {profile.email}
            </a>
            <a href={profile.resumeFile} className="btn btn-ghost-light" download>
              Download résumé
            </a>
          </div>

          <div className="contact-links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <span>{profile.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
