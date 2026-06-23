import { useReveal } from "../hooks/useReveal.js";
import { skillGroups } from "../data/resume.js";

function SkillGroup({ group, index }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className={`skill-card reveal reveal-delay-${(index % 3) + 1}`}
    >
      <h3 className="skill-card-title">{group.title}</h3>
      <div className="skill-chips">
        {group.items.map((item) => (
          <span className="chip" key={item}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const headRef = useReveal();
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div ref={headRef} className="reveal section-head">
          <p className="eyebrow">Technical skills</p>
          <h2>The toolkit.</h2>
          <p>
            From core CS fundamentals to the frameworks I reach for when building
            full-stack apps.
          </p>
        </div>

        <div className="skill-grid">
          {skillGroups.map((group, i) => (
            <SkillGroup group={group} index={i} key={group.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
