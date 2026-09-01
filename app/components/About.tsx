import { personalInfo, languages, strengths, sectionMeta } from "@/data/portfolio";
import {
  ScrollReveal,
  StaggerReveal,
  StaggerItem,
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  smoothTransition,
} from "./AnimationProvider";

export default function About() {
  const meta = sectionMeta.about;

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-label">{meta.label}</span>
            <h2 className="section-title">{meta.title}</h2>
            <p className="section-subtitle">{meta.subtitle}</p>
          </div>
        </ScrollReveal>

        <div className="about-grid">
          <ScrollReveal variants={fadeInLeft}>
            <div className="about-text">
              <p>{personalInfo.summary}</p>
              {personalInfo.aboutParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

          </ScrollReveal>

          <ScrollReveal variants={fadeInRight} delay={0.15}>
            <div className="about-info-cards">
              <div className="about-info-card">
                <div className="about-info-icon">📍</div>
                <div>
                  <div className="about-info-label">Location</div>
                  <div className="about-info-value">{personalInfo.location}</div>
                </div>
              </div>

              <div className="about-info-card">
                <div className="about-info-icon">💼</div>
                <div>
                  <div className="about-info-label">Experience</div>
                  <div className="about-info-value">{personalInfo.experience}</div>
                </div>
              </div>
{/* 
              <div className="about-info-card">
                <div className="about-info-icon">🟢</div>
                <div>
                  <div className="about-info-label">Status</div>
                  <div className="about-info-value">{personalInfo.availability}</div>
                </div>
              </div> */}

              <div className="about-info-card">
                <div className="about-info-icon">🌐</div>
                <div>
                  <div className="about-info-label">Languages</div>
                  <div className="about-info-value">
                    {languages.map((l) => `${l.name} (${l.level})`).join(" · ")}
                  </div>
                </div>
              </div>

              <div className="about-info-card">
                <div className="about-info-icon">📧</div>
                <div>
                  <div className="about-info-label">Email</div>
                  <div className="about-info-value">{personalInfo.email}</div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
        
            <StaggerReveal className="about-strengths">
              {strengths.map((s) => (
                <StaggerItem
                  key={s.title}
                  className="about-strength-card"
                  variants={fadeInUp}
                  transition={smoothTransition}
                >
                  <div className="about-strength-icon">{s.icon}</div>
                  <div className="about-strength-title">{s.title}</div>
                  <div className="about-strength-desc">{s.desc}</div>
                </StaggerItem>
              ))}
            </StaggerReveal>
      </div>
    </section>
  );
}
