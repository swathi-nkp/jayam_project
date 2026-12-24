import React from 'react';
import {
  UserCheck,
  Apple,
  Dumbbell,
  Droplets,
  Lock,
  Users,
} from 'lucide-react';
import { FACILITIES } from '../data';

// Map simple icon names from data.js to Lucide icons
const ICONS = {
  trainer: UserCheck,
  nutrition: Apple,
  equipment: Dumbbell,
  shower: Droplets,
  locker: Lock,
  community: Users,
};

export default function Facilities() {
  return (
    <section id="facilities" className="section">
      <div className="container">
        <div className="section-head">
          <p className="section-tag">WHY CHOOSE US</p>
          <h2>Top Facilities</h2>
          <p className="section-sub">
            Discover a wide range of premium amenities designed to enhance your
            workout experience and support your fitness goals perfectly.
          </p>
        </div>

        <div className="grid-3">
          {FACILITIES.map((item, idx) => {
            const Icon = ICONS[item.icon];
            return (
              <div
                key={item.title}
                className={`facility-card ${idx % 3 === 1 ? 'shifted' : ''}`}
              >
                <div
                  className="facility-icon-bg"
                  style={{ backgroundColor: item.tint }}
                >
                  <div className="facility-icon-box">
                    <Icon size={24} />
                  </div>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Icon className="facility-watermark" size={96} aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
