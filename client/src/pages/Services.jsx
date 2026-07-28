import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard.jsx";
import { services } from "../data/services.jsx";

export default function Services() {
  return (
    <section className="section page-header-section">
      <div className="container">
        <p className="eyebrow">What we do</p>
        <h1>Our Services</h1>
        <p className="section-intro">
          From your first landing page to internal tools that run your business, we design and
          build software that fits how your team actually works.
        </p>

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
          <Link to="/contact" className="btn btn--primary">
            Start a project
          </Link>
        </div>
      </div>
    </section>
  );
}
