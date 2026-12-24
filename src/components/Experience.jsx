import React from 'react';
import { ArrowRight, Activity, Users } from 'lucide-react';
import { EXPERIENCE_IMAGES } from '../data';

export default function Experience() {
  return (
    <section className="section">
      <div className="container">
        <div className="experience-box">
          <div className="experience-left">
            <span className="pill-badge dark">Premium Fitness Experience</span>
            <h2>
              Build your best
              <br />
              body at our
              <br />
              <span className="accent-cyan">fitness club</span>
            </h2>
            <p>
              Discover a space designed to inspire your best self. From
              cutting-edge equipment to expert coaching, group classes, and
              recovery zones — we have everything you need to transform.
            </p>
            <a href="#trainers" className="btn-outline light">
              Explore Now <ArrowRight size={16} />
            </a>
          </div>

          <div className="experience-right">
            <div className="exp-frame">
              <div className="exp-grid">
                {EXPERIENCE_IMAGES.map((src, i) => (
                  <img key={src} src={src} alt={`Fitness club view ${i + 1}`} />
                ))}
              </div>

              {/* Floating info badges */}
              <div className="exp-badge badge-left">
                <span className="exp-badge-icon purple">
                  <Activity size={18} />
                </span>
                <div>
                  <strong>Modern</strong>
                  <span>Equipment</span>
                </div>
              </div>

              <div className="exp-badge badge-bottom">
                <span className="exp-badge-icon cyan">
                  <Users size={18} />
                </span>
                <div>
                  <strong>24/7</strong>
                  <span>Expert Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
