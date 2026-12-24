import React from 'react';
import { ArrowRight, ThumbsUp, TrendingUp } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../data';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-box">
          <div className="about-circle-top" aria-hidden="true" />
          <div className="about-circle-bottom" aria-hidden="true" />

          <div className="about-left">
            <span className="pill-badge gradient">About Company</span>
            <h2>We believe in doing the right thing</h2>
            <p className="about-desc">
              Foster a supportive and inclusive environment where our team can
              thrive. We believe in doing the right thing, always.
            </p>

            <div className="about-cards">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="mini-card">
                  <div
                    className="mini-icon"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.icon === 'growth' ? (
                      <ThumbsUp size={18} color="#fff" />
                    ) : (
                      <TrendingUp size={18} color="#fff" />
                    )}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>

            <a href="#services" className="btn-outline purple">
              Learn More <ArrowRight size={16} />
            </a>
          </div>

          <div className="about-right">
            <img
              src="/images/about-gym.png"
              alt="Group fitness cardio workout class"
              className="about-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
