import { useReveal } from "../hooks/useReveal.js";
import { about } from "../data/resume.js";

function Stat({ stat, index }) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`about-stat reveal reveal-delay-${index + 1}`}>
      <span className="about-stat-value">{stat.value}</span>
      <span className="about-stat-label">{stat.label}</span>
    </div>
  );
}

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="about">
      <div className="container about-inner">
        <div ref={ref} className="reveal about-text">
          <p className="eyebrow">About</p>
          <h2>Studying systems, shipping products.</h2>
          {about.paragraphs.map((p, i) => (
            <p className="about-paragraph" key={i}>
              {p}
            </p>
          ))}
        </div>

        <div className="about-stats">
          {about.stats.map((s, i) => (
            <Stat stat={s} index={i} key={s.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
