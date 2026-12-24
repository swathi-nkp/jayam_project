import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-head">
          <h2>Services</h2>
          <p className="section-sub">
            Train smarter, eat better, and recover faster with our complete
            range of services.
          </p>
        </div>

        <div className="grid-4">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="service-card"
              style={{ backgroundColor: service.color }}
            >
              <div
                className="service-photo-wrap"
                style={{ backgroundColor: service.ring }}
              >
                <img src={service.image} alt={service.title} />
              </div>

              <div className="service-footer">
                <h3>{service.title}</h3>
                <a
                  href="#blog"
                  className="circle-arrow"
                  aria-label={`Learn more about ${service.title}`}
                >
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
