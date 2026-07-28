import "./About.css";

const STATS = [
  {
    value: "10+",
    label: "Projects delivered",
    detail: "Across web, mobile, and cloud platforms",
  },
  {
    value: "4+",
    label: "Happy clients",
    detail: "Startups and small businesses we've partnered with",
  },
  {
    value: "2+",
    label: "Years combined experience",
    detail: "Hands-on experience building production software",
  },
  {
    value: "24/7",
    label: "Support on live products",
    detail: "Monitoring and fixes for products already in use",
  },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about-inner">
        <div className="about-copy">
          <span className="eyebrow">About KalaravaTech</span>
          <h2>
            A small team, <span className="gradient-text">shipping real software</span>
          </h2>
          <p>
            We're a software engineering studio focused on building reliable,
            maintainable products — not just prototypes. Every engagement pairs
            clear communication with production-grade code, so what we ship keeps
            working long after launch day.
          </p>
          <p>
            Whether you're a founder validating an idea or an established business
            modernizing your stack, we plug in as an extension of your team.
          </p>
        </div>

        <div className="about-stats">
          {STATS.map((stat) => (
            <div key={stat.label} className="stat-card">
              <div className="stat-value gradient-text">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-detail">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
