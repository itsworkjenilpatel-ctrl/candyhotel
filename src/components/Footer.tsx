import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <span className="brand__mark">C</span>
          <span className="brand__name">Candy Hotel</span>
        </div>
        <nav className="site-footer__links" aria-label="Footer">
          <a href="#rooms">Rooms</a>
          <a href="#menu">Food Menu</a>
          <a href="#terms">Terms & Conditions</a>
          <a href="#contact">Contact</a>
        </nav>
        <p className="site-footer__copy">
          © {year} Candy Hotel. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
