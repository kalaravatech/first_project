import logo from "../assets/logo/kalaravatech-logo.png";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#top" className="footer-brand">
          <img src={logo} alt="KalaravaTech" />
        </a>
        <p className="footer-tagline">Code the future, shape the difference.</p>
        <nav className="footer-links">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <p className="footer-copy">&copy; {year} KalaravaTech. All rights reserved.</p>
      </div>
    </footer>
  );
}
