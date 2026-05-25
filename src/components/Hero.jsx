import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-stage" aria-hidden="true">
        {/* Layered gradients suggest warm light through tall windows */}
        <div className="hero-layer hero-layer-1" />
        <div className="hero-layer hero-layer-2" />
        <div className="hero-layer hero-layer-3" />
      </div>

      <div className="container hero-content">
        <div className="hero-eyebrow">Lisbon · Since 2019</div>

        <h1 className="hero-title">
          <span className="hero-line">A&nbsp;</span>
          <span className="hero-line hero-italic">Mediterranean&nbsp;</span>
          <span className="hero-line">table.</span>
        </h1>

        <p className="hero-sub">
          Olive oil, fire, salt &mdash; and the people who love them.
          Open daily for lunch and dinner.
        </p>

        <div className="hero-cta">
          <a href="#reserve" className="btn btn-primary">Reserve a table</a>
          <a href="#menu" className="btn btn-ghost">View the menu</a>
        </div>
      </div>

      <div className="hero-base">
        <div className="container hero-base-inner">
          <div className="hero-meta">
            <span className="meta-label">Today</span>
            <span className="meta-value">Open · 12:30 — 23:00</span>
          </div>
          <div className="hero-meta">
            <span className="meta-label">Rua das Flores 42</span>
            <span className="meta-value">Chiado · Lisbon</span>
          </div>
          <a href="#reserve" className="hero-base-link">
            <span>Book now</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
