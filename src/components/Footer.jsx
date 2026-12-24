import React from 'react';
import { Link } from 'react-router-dom';
import AivexelLogo from './AivexelLogo';
import { BRAND, SERVICES } from '../data/services';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" aria-label="AIVEXEL Home">
              <AivexelLogo size={30} />
            </Link>
            <p className="footer-tagline">{BRAND.tagline}</p>
            <p className="footer-summary">{BRAND.summary}</p>
          </div>

          <div className="footer-col">
            <h3>Services</h3>
            <ul className="footer-links">
              <li>
                <Link to="/services">All Services</Link>
              </li>
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Company</h3>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/industries">Industries</Link>
              </li>
              <li>
                <Link to="/approach">Our Approach</Link>
              </li>
              <li>
                <Link to="/about">About AIVEXEL</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Get Started</h3>
            <ul className="footer-links">
              <li>
                <Link to="/demo">Interactive Demo</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} AIVEXEL. All rights reserved.</span>
          <span>Local preview — no external or paid services connected.</span>
        </div>
      </div>
    </footer>
  );
}
