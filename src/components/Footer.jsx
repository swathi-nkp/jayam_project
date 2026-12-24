import React, { useState } from 'react';
import { FOOTER_LINKS } from '../data';

export default function Footer({ onOpenCall }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div>
            <a href="#home" className="logo">
              FITBEGIN
            </a>
            <p className="footer-desc">
              Curated workouts, smart coaching, and energizing community classes
              — engineered for bold, confident movers.
            </p>

            <div className="status-pill">
              <span className="status-dot" />
              <div>
                <small>LIVE CLASS STATUS</small>
                <strong className="status-purple">48 classes</strong>
                <strong>active now</strong>
              </div>
            </div>

            <div className="footer-socials">
              <a href="#home" aria-label="Instagram">IG</a>
              <a href="#home" aria-label="LinkedIn">in</a>
              <a href="#home" aria-label="Behance">Bē</a>
            </div>
          </div>

          {/* Explore Column */}
          <div>
            <h4>EXPLORE</h4>
            <ul>
              {FOOTER_LINKS.explore.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4>COMPANY</h4>
            <ul>
              {FOOTER_LINKS.company.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4>SIGNAL ALERTS</h4>
            <p className="footer-desc small">
              Drop your email for workout challenges, program launches, and
              weekly training tips.
            </p>

            <form className="newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                }}
                required
              />
              <button type="submit">Notify</button>
            </form>

            {subscribed ? (
              <p className="footer-note success">
                You are subscribed! Watch your inbox for weekly tips.
              </p>
            ) : (
              <p className="footer-note">
                No spam. Just bespoke workouts and club updates.
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 FitBegin. Crafted for motion over stasis.</p>
          <p>
            Need a bespoke plan?{' '}
            <button type="button" className="text-btn" onClick={onOpenCall}>
              Request a curator call
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
}
