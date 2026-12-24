import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data';

export default function Navbar({ onOpenCall }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="logo">
          FITBEGIN
        </a>

        {/* Desktop Links */}
        <nav className="nav-links" aria-label="Main navigation">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className={index === 0 ? 'active' : ''}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button className="nav-cta" onClick={onOpenCall}>
          BESPOKE CALL
        </button>

        {/* Mobile Menu Button */}
        <button
          className="mobile-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="mobile-menu">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button
            className="nav-cta"
            onClick={() => {
              setMenuOpen(false);
              onOpenCall();
            }}
          >
            BESPOKE CALL
          </button>
        </div>
      )}
    </header>
  );
}
