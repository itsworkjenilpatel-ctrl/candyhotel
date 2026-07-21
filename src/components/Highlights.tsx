import "./Highlights.css";

const HIGHLIGHTS = [
  {
    id: "rooms",
    label: "Rooms & Suites",
    desc: "Elegant rooms designed for rest, with quiet comfort at their core.",
    href: "#rooms",
  },
  {
    id: "menu",
    label: "Food Menu",
    desc: "A thoughtfully crafted menu — from comforting classics to fresh picks.",
    href: "#menu",
  },
];

function Highlights() {
  return (
    <section className="highlights" aria-label="Explore Candy Hotel">
      <div className="highlights__inner">
        {HIGHLIGHTS.map((item) => (
          <a key={item.id} href={item.href} className="highlight-card">
            <span className="highlight-card__label">{item.label}</span>
            <p className="highlight-card__desc">{item.desc}</p>
            <span className="highlight-card__link">Discover more →</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Highlights;
