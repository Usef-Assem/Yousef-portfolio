import { skillGroups, sectionMeta } from "@/data/portfolio";
import {
  ScrollReveal,
  StaggerReveal,
  StaggerItem,
  fadeInUp,
  smoothTransition,
  staggerContainerFast,
} from "./AnimationProvider";

export default function Skills() {
  const meta = sectionMeta.skills;

  return (
    <section className="section" id="skills">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">{meta.label}</span>
            <h2 className="section-title">{meta.title}</h2>
            <p className="section-subtitle">{meta.subtitle}</p>
          </div>
        </ScrollReveal>

        <StaggerReveal className="skills-grid" variants={staggerContainerFast}>
          {skillGroups.map((group) => (
            <StaggerItem
              key={group.title}
              className="skill-group-card"
              variants={fadeInUp}
              transition={smoothTransition}
            >
              <h3 className="skill-group-title">{group.title}</h3>
              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
