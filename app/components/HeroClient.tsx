"use client";

import { personalInfo, socialLinks, heroFloatingTags, contact } from "@/data/portfolio";
import { HeroReveal, StaggerItem } from "./AnimationProvider";
import { Variants } from "framer-motion";
import heroImage from "@/public/Yousef.png";
import Image from "next/image";


const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 },
  },
};

const floatVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.8 + i * 0.15 },
  }),
};
function GmailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function HeroContent() {
  return (
    <HeroReveal
      className="hero-content"
      variants={containerVariants}
    >
      <StaggerItem variants={itemVariants}>
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          {personalInfo.availability}
        </div>
      </StaggerItem>

      <StaggerItem variants={itemVariants} className="hero-heading">
        <h1 className="hero-heading">
          {personalInfo.heroGreeting}{" "}
          <span className="hero-heading-accent">{personalInfo.shortName}</span>
        </h1>
      </StaggerItem>

      <StaggerItem
        variants={itemVariants}
        className="text-xl font-medium text-[var(--color-text-secondary)] -mt-2"
      >
        <p>{personalInfo.role}</p>
      </StaggerItem>

      <StaggerItem variants={itemVariants} className="hero-description">
        <p>{personalInfo.summary}</p>
      </StaggerItem>

      <StaggerItem variants={itemVariants} className="hero-buttons">
        <a href="#projects" className="btn btn-primary">
          View My Work <ArrowIcon />
        </a>
        <a href="#contact" className="btn btn-secondary">
          Contact Me
        </a>
      </StaggerItem>

<StaggerItem variants={itemVariants} className="hero-socials">
  <a
    href={`mailto:${contact.email}`}
    className="social-icon"
    aria-label="Email"
  >
    <GmailIcon />
  </a>

  {socialLinks.map((link) => (
    <a
      key={link.label}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="social-icon"
      aria-label={link.label}
    >
      {link.label === "LinkedIn" ? <LinkedInIcon /> : <GitHubIcon />}
    </a>
  ))}
</StaggerItem>
    </HeroReveal>
  );
}

export function HeroImage() {
  return (
    <HeroReveal
      className="hero-image-wrapper"
      variants={imageVariants}
    >
      <div className="hero-image-container">
        <div className="hero-image-bg" />
        <div className="hero-image-main">
          {/* Placeholder - replace with your photo */}
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #e8edff 0%, #ddd6fe 100%)",
              fontSize: "4rem",
              color: "var(--color-accent)",
            }}
          >
            <Image
              src={heroImage}
              alt="Hero"
              width={500}
              height={500}
            />
          </div>
        </div>
      </div>

      {/* Floating elements */}
      {heroFloatingTags.map((tag, i) => (
        <StaggerItem
          key={tag.label}
          className={`hero-float hero-float--${i + 1}`}
          variants={floatVariants}
          custom={i}
        >
          {tag.emoji} {tag.label}
        </StaggerItem>
      ))}
    </HeroReveal>
  );
}
