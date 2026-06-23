import { useReveal } from "../hooks/useReveal.js";
import { achievements, competitiveProgramming } from "../data/resume.js";

function AchievementItem({ item, index }) {
  const ref = useReveal();
  return (
    <li ref={ref} className={`achv-item reveal reveal-delay-${(index % 3) + 1}`}>
      <span className="achv-date">{item.date}</span>
      <h3 className="achv-title">{item.title}</h3>
      <p className="achv-desc">{item.description}</p>
    </li>
  );
}

export default function Achievements() {
  const headRef = useReveal();
  const cpRef = useReveal();

  return (
    <section id="achievements" className="achievements">
      <div className="container">
        <div ref={headRef} className="reveal section-head">
          <p className="eyebrow">Achievements & activity</p>
          <h2>Outside the classroom.</h2>
        </div>

        <ul className="achv-grid">
          {achievements.map((item, i) => (
            <AchievementItem item={item} index={i} key={item.title} />
          ))}
        </ul>

        <div ref={cpRef} className="reveal cp-panel">
          <p className="cp-label">Competitive programming</p>
          <div className="cp-row">
            {competitiveProgramming.map((cp) => (
              <div className="cp-item" key={cp.platform}>
                <span className="cp-platform">{cp.platform}</span>
                <span className="cp-rating">{cp.rating}</span>
                <span className="cp-max">peak {cp.max}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
