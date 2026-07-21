import { useEffect, useState } from "react";
import "./Header.css";

const NAV_LINKS = [
  { label: "Rooms", href: "#rooms" },
  { label: "Food Menu", href: "#menu" },
  { label: "Terms & Conditions", href: "#terms" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="site-header__inner">
        <a href="#top" className="brand">
          <span className="brand__mark">C</span>
          <span className="brand__name">Candy Hotel</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className="nav-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={`nav-toggle__bar ${menuOpen ? "open" : ""}`} />
          <span className={`nav-toggle__bar ${menuOpen ? "open" : ""}`} />
          <span className={`nav-toggle__bar ${menuOpen ? "open" : ""}`} />
        </button>
      </div>

      <nav
        className={`nav-mobile ${menuOpen ? "nav-mobile--open" : ""}`}
        aria-label="Primary mobile"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="nav-mobile__link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Header;
