import { HeroContent, HeroImage } from "./HeroClient";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* Background elements */}
      <div className="hero-bg">
        <div className="hero-bg-shape hero-bg-shape--1" />
        <div className="hero-bg-shape hero-bg-shape--2" />
        <div className="hero-bg-shape hero-bg-shape--3" />
        <div className="hero-grid" />
      </div>

      <div className="container hero-inner">
        <HeroContent />
        <HeroImage />
      </div>
    </section>
  );
}

