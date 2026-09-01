

import { experiences, sectionMeta } from "@/data/portfolio";
import { ScrollReveal, fadeInLeft } from "./AnimationProvider";

export default function Experience() {
  const meta = sectionMeta.experience;

  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">{meta.label}</span>
            <h2 className="section-title">{meta.title}</h2>
            <p className="section-subtitle">{meta.subtitle}</p>
          </div>
        </ScrollReveal>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <ScrollReveal
              key={`${exp.company}-${exp.role}`}
              variants={fadeInLeft}
              delay={i * 0.15}
            >
              <div className="timeline-item">
                <div
                  className={`timeline-dot ${exp.current ? "" : "timeline-dot--past"}`}
                />
                <div className="timeline-card">
                  <div className="timeline-header">
                    <div>
                      <div className="timeline-role">{exp.role}</div>
                      <div className="timeline-company">{exp.company}</div>
                    </div>
                    <span
                      className={`timeline-date ${exp.current ? "timeline-date--current" : ""}`}
                    >
                      {exp.startDate} — {exp.endDate}
                    </span>
                  </div>

                  <p className="timeline-description">{exp.description}</p>

                  <ul className="timeline-achievements">
                    {exp.achievements.map((achievement, j) => (
                      <li key={j}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
