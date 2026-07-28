import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard.jsx";
import { services } from "../data/services.jsx";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <p className="eyebrow">Virtual Software Solutions</p>
          <h1 className="hero__heading">kalaravaTech &ndash; Virtual Software Solutions</h1>
          <p className="hero__subheading">
            We build modern websites and web applications for startups and small businesses,
            working fully remote so you can get quality software from anywhere.
          </p>
          <div className="hero__actions">
            <a href="#services-preview" className="btn btn--primary">
              View Our Services
            </a>
            <Link to="/contact" className="btn btn--outline">
              Contact kalaravaTech
            </Link>
          </div>
        </div>
      </section>

      <section className="section about-preview">
        <div className="container about-preview__inner">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2>A remote-first team, built for real business problems</h2>
            <p>
              kalaravaTech is a virtual software solutions company focused on building simple,
              effective software &mdash; websites, dashboards, and custom web applications that
              help startups and small businesses manage their work, data, and customers.
            </p>
            <Link to="/about" className="link-arrow">
              Learn more about us &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section id="services-preview" className="section services-preview">
        <div className="container">
          <p className="eyebrow">What we do</p>
          <h2>Our Services</h2>
          <div className="card-grid">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                Icon={service.Icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
          <div className="services-preview__cta">
            <Link to="/services" className="link-arrow">
              See all services &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="section contact-banner">
        <div className="container contact-banner__inner">
          <h2>Ready to build your next software solution?</h2>
          <p>Let&rsquo;s talk about your project &mdash; we work fully remote, wherever you are.</p>
          <Link to="/contact" className="btn btn--primary btn--on-dark">
            Contact kalaravaTech
          </Link>
        </div>
      </section>
    </>
  );
}
