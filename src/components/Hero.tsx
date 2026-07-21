import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__overlay" />
      <div className="hero__content">
        <p className="hero__eyebrow">Est. Since a promise of comfort</p>
        <h1 className="hero__title">
          Candy Hotel
        </h1>
        <p className="hero__subtitle">
          A refined stay, warmly kept — where every detail is looked after
          so yours doesn't have to be.
        </p>
        <div className="hero__actions">
          <a href="#rooms" className="btn btn--primary">
            Explore Rooms
          </a>
          <a href="#contact" className="btn btn--ghost">
            Enquire Now
          </a>
        </div>
      </div>
      <div className="hero__scroll-cue" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}

export default Hero;
