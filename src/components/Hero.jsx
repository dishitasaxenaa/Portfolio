import { profile } from "../data/resume.js";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="hero-dot" aria-hidden="true" />
            Open to Work
          </p>

          <h1 className="hero-title">
            Building software,
            <br />
            <span className="hero-title-emph">one commit at a time.</span>
          </h1>

          <p className="hero-tagline">{profile.tagline}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View projects
            </a>
            <a href={profile.resumeFile} className="btn btn-ghost" download>
              Download résumé
            </a>
          </div>

          <div className="hero-links" aria-label="Profiles">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={`mailto:${profile.email}`}>Email ↗</a>
          </div>
        </div>

        <div className="hero-mark" aria-hidden="true">
          <svg viewBox="0 0 420 460" className="hero-blob" role="presentation">
            <path
              fill="var(--teal)"
              d="M210 8c84 0 138 47 168 110 26 55 25 121-8 175-35 57-96 95-163 100-69 5-141-24-176-83C-2 250-7 173 30 113 67 53 134 8 210 8Z"
            />
          </svg>
          <img
            src="/DishitaImg.png"
            alt="Dishita Saxena"
            className="hero-photo"
          />
          <div className="hero-mark-chip hero-mark-chip-1">
            <span className="chip-led" /> 8.8 CGPA
          </div>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span />
        scroll
      </div>
    </section>
  );
}
