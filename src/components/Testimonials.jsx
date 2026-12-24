import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div className="section-head">
          <h2>Testimonial</h2>
          <p className="section-sub">
            See what our customers have to say about their experience working
            with us.
          </p>
        </div>

        <div className="grid-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="testimonial-card"
              style={{ background: item.bg }}
            >
              <span className="quote-mark" aria-hidden="true">
                “
              </span>

              <img src={item.avatar} alt={item.name} className="avatar" />

              <p className="testimonial-quote">&ldquo; {item.quote} &rdquo;</p>

              <div className="stars" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} size={18} fill="#f5a623" color="#f5a623" />
                ))}
              </div>

              <h3>{item.name}</h3>
              <span className="testimonial-role">{item.role}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
