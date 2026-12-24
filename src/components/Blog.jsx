import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_QUICK_LINKS } from '../data';

export default function Blog() {
  const [activeTag, setActiveTag] = useState(null);

  return (
    <section id="blog" className="section blog-section">
      <div className="container">
        <div className="blog-header">
          <h2>BLOG</h2>
          <a href="#blog" className="btn-outline purple">
            Read Our Blog <ArrowRight size={16} />
          </a>
        </div>

        {/* Row 1: Featured full-width post */}
        <article className="blog-featured">
          <img
            src="/images/blog-featured.png"
            alt="Full-body home gym training"
          />
          <div className="blog-featured-badge">
            <p className="blog-meta">
              <strong>Category.</strong> GYM <span>| 22 Feb</span>
            </p>
            <h3>BEST FULL-BODY HOME GYM MACHINES!</h3>
          </div>
        </article>

        {/* Row 2: Two side-by-side colorful cards */}
        <div className="blog-grid-2">
          <article className="blog-card blog-lime">
            <h3>
              READY, SET, GO!
              <br />
              HOW TO START
              <br />
              RUNNING TO
              <br />
              STAY FIT
            </h3>
            <p>
              Walking is recognized as a safe and effective mode of exercise
              when the goal is to improve fitness, health, or both. Something as
              simple as a daily brisk walk can help someone get started.
            </p>
            <ul className="blog-quick-links">
              {BLOG_QUICK_LINKS.map((title) => (
                <li key={title}>
                  <a href="#blog">
                    <span>{title}</span>
                    <ArrowRight size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </article>

          <article className="blog-card blog-blue">
            <h3>
              OVERCOMING LAZINESS IN
              <br />
              SPORTS
            </h3>
            <img
              src="/images/blog-runner.png"
              alt="Focused runner wearing a blue visor"
            />
          </article>
        </div>

        {/* Row 3: Dark photo card + Categories tag card */}
        <div className="blog-grid-2">
          <article className="blog-card blog-photo">
            <img
              src="/images/blog-yoga.png"
              alt="Athlete practicing core balance training"
            />
            <div className="blog-photo-overlay">
              <h3>ATHLETIC TRAINING IS ONE OF THE HARDEST STYLES OF TRAINING</h3>
            </div>
          </article>

          <article className="blog-card blog-purple">
            <div className="tag-list">
              {BLOG_CATEGORIES.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`tag-pill ${activeTag === tag ? 'selected' : ''}`}
                  onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="blog-purple-footer">
              <span>
                {activeTag ? `Showing: ${activeTag}` : 'View All Categories'}
              </span>
              <button
                type="button"
                className="circle-arrow"
                aria-label="Reset category filter"
                onClick={() => setActiveTag(null)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
