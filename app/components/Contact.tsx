

import { contact, sectionMeta } from "@/data/portfolio";
import { ScrollReveal, fadeInUp, scaleIn } from "./AnimationProvider";

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

export default function Contact() {
  const meta = sectionMeta.contact;

  return (
    <section className="section contact-section" id="contact">
      <div className="contact-bg" />
      <div className="container">
        <div className="contact-inner">
          <ScrollReveal variants={scaleIn}>
            <span className="section-label">{meta.label}</span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="contact-heading">{meta.title}</h2>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <p className="contact-description">{meta.subtitle}</p>
          </ScrollReveal>

          <ScrollReveal variants={fadeInUp} delay={0.2}>
            <div className="contact-cards">
              <a href={`mailto:${contact.email}`} className="contact-card">
                <div className="contact-card-icon">📧</div>
                <div className="contact-card-label">Email</div>
                <div className="contact-card-value">{contact.email}</div>
              </a>

              <a href={`tel:${contact.phone}`} className="contact-card">
                <div className="contact-card-icon">📱</div>
                <div className="contact-card-label">Phone</div>
                <div className="contact-card-value">{contact.phone}</div>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal variants={fadeInUp} delay={0.25}>
            <div className="contact-socials">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
                aria-label="GitHub"
              >
                <GitHubIcon />
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div style={{ marginTop: "1.5rem" }}>
              <a href={`mailto:${contact.email}`} className="btn btn-primary">
                Send Me an Email
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
