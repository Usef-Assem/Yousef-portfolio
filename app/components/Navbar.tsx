"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, personalInfo } from "@/data/portfolio";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? "scrolled" : ""}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container navbar-inner">
          <a href="#" className="navbar-logo">
            {personalInfo.shortName.split(" ")[0]}
            <span>.{personalInfo.shortName.split(" ")[1]?.[0] || ""}</span>
          </a>

          <ul className="navbar-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
  <li>
  <a
    href="/Yousef_Assem_cv.pdf"
    download="Yousef_Assem_cv.pdf"
    className="navbar-cta"
  >
    Download CV
  </a>
</li>
          </ul>

          <button
            className={`hamburger ${mobileOpen ? "open" : ""}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu-overlay open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeMobile}
          />
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        <ul>
          {navLinks.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, x: 20 }}
              animate={
                mobileOpen
                  ? { opacity: 1, x: 0, transition: { delay: 0.1 + i * 0.05 } }
                  : { opacity: 0, x: 20 }
              }
            >
              <a href={link.href} onClick={closeMobile}>
                {link.label}
              </a>
            </motion.li>
          ))}
          <motion.li
            initial={{ opacity: 0, x: 20 }}
            animate={
              mobileOpen
                ? { opacity: 1, x: 0, transition: { delay: 0.1 + navLinks.length * 0.05 } }
                : { opacity: 0, x: 20 }
            }
          >
            <a
              href="#contact"
              onClick={closeMobile}
              style={{
                color: "#fff",
                background: "var(--color-accent)",
                textAlign: "center",
                marginTop: "0.5rem",
              }}
            >
              Let&apos;s Talk
            </a>
          </motion.li>
        </ul>
      </div>
    </>
  );
}
