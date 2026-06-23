import { useReveal } from "../hooks/useReveal.js";
import { education } from "../data/resume.js";

function EduItem({ item, index }) {
  const ref = useReveal();
  return (
    <li ref={ref} className={`edu-item reveal reveal-delay-${index + 1}`}>
      <div className="edu-marker" aria-hidden="true" />
      <div className="edu-content">
        <span className="edu-period">{item.period}</span>
        <h3 className="edu-school">{item.school}</h3>
        <p className="edu-detail">{item.detail}</p>
        <p className="edu-meta">{item.meta}</p>
        {item.extra && <p className="edu-extra">{item.extra}</p>}
      </div>
    </li>
  );
}

export default function Education() {
  const headRef = useReveal();
  return (
    <section id="education" className="education">
      <div className="container">
        <div ref={headRef} className="reveal section-head">
          <p className="eyebrow">Education</p>
          <h2>Where the fundamentals come from.</h2>
        </div>

        <ol className="edu-timeline">
          {education.map((item, i) => (
            <EduItem item={item} index={i} key={item.school} />
          ))}
        </ol>
      </div>
    </section>
  );
}
