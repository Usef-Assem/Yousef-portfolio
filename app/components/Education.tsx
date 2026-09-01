import { education, sectionMeta } from "@/data/portfolio";
import {
  ScrollReveal,
  StaggerReveal,
  StaggerItem,
  fadeInUp,
  smoothTransition,
} from "./AnimationProvider";

export default function Education() {
  const meta = sectionMeta.education;

  return (
    <section className="section education-section" id="education">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">{meta.label}</span>
            <h2 className="section-title">{meta.title}</h2>
            <p className="section-subtitle">{meta.subtitle}</p>
          </div>
        </ScrollReveal>

        <StaggerReveal className="education-grid">
          {education.map((edu) => (
            <StaggerItem
              key={`${edu.degree}-${edu.institution}`}
              className="education-card"
              variants={fadeInUp}
              transition={smoothTransition}
            >
              <div className="education-icon">🎓</div>
              <h3 className="education-degree">{edu.degree}</h3>
              <p className="education-institution">{edu.institution}</p>
              <p className="education-date">
                {edu.startDate ? `${edu.startDate} — ${edu.endDate}` : edu.endDate}
              </p>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
