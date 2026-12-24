import React from 'react';
import { HERO_STATS } from '../data';

export default function Hero() {
  return (
    <section id="home" className="hero">
      {/* Decorative giant faint background words */}
      <span className="hero-bg-word word-left" aria-hidden="true">
        FITNESS
      </span>
      <span className="hero-bg-word word-right" aria-hidden="true">
        HEALTH
      </span>

      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hero-eyebrow">
            <span className="eyebrow-line" /> UNLEASH YOUR POTENTIAL
          </p>

          <h1>
            Once you start
            <br />
            <span className="outline-word">EXERCISING</span>
            <br />
            Never Stop
          </h1>

          <p className="hero-desc">
            As soon as you start using our advanced training methodologies, you
            will see how effective and transformative they are. Start your
            journey to a healthier you today.
          </p>

          <div className="hero-stats">
            {HERO_STATS.map((stat, index) => (
              <div key={stat.label} className="stat-item">
                {index > 0 && <span className="stat-divider" />}
                <div>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="/images/hero-athlete.png"
            alt="Athletic woman leaping in workout gear"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}
