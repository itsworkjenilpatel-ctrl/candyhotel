import SealDivider from "./SealDivider";
import "./Welcome.css";

function Welcome() {
  return (
    <section className="welcome">
      <div className="welcome__inner">
        <SealDivider />
        <h2 className="welcome__title">A Warm Welcome, Every Time</h2>
        <p className="welcome__text">
          Candy Hotel was built on a simple idea: hospitality should feel
          personal, never rehearsed. From the moment you arrive, our team
          looks after the details — quiet rooms, attentive service, and
          spaces designed to help you slow down.
        </p>
        <div className="welcome__stats">
          <div className="stat">
            <span className="stat__num">24/7</span>
            <span className="stat__label">Front Desk & Concierge</span>
          </div>
          <div className="stat">
            <span className="stat__num">100%</span>
            <span className="stat__label">Guest-first Service</span>
          </div>
          <div className="stat">
            <span className="stat__num">5★</span>
            <span className="stat__label">Comfort Standard</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Welcome;
