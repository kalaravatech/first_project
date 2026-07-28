import logo from "../assets/logo/kalaravatech-logo.png";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">Software &amp; Digital Engineering</span>
          <h1>
            Code the <span className="gradient-text">future</span>,
            <br />
            shape the <span className="gradient-text">difference</span>.
          </h1>
          <p>
            KalaravaTech partners with startups and businesses to design, build, and
            scale web, mobile, and cloud products — from first prototype to
            production.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Start a project
            </a>
            <a href="#services" className="btn btn-secondary">
              Explore services
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-glow" aria-hidden="true" />
          <img src={logo} alt="KalaravaTech logo" className="hero-logo" />
        </div>
      </div>
    </section>
  );
}
