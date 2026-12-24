import React from 'react';
import { TRAINERS } from '../data';

export default function Trainers() {
  return (
    <section id="trainers" className="section">
      <div className="container">
        <div className="section-head">
          <h2>Our Trainers</h2>
          <p className="section-sub">
            Dedicated to helping you achieve your fitness goals with
            personalized guidance and motivation.
          </p>
        </div>

        <div className="trainers-grid">
          {TRAINERS.map((trainer) => (
            <div key={trainer.name} className="trainer-card">
              <img src={trainer.image} alt={trainer.name} />
              <div className="trainer-info">
                <h3>{trainer.name}</h3>
                <span>{trainer.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
