import { services } from "../data/services.js";
import { ICONS } from "./icons.jsx";
import "./Services.css";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">What we do</span>
          <h2>Services built to move you forward</h2>
          <p>
            From idea to launch and beyond, we cover the full stack so you can focus
            on your business, not your infrastructure.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article key={service.title} className="service-card">
              <div className="service-icon">{ICONS[service.icon]}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
