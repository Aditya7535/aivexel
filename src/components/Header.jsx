import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import AivexelLogo from './AivexelLogo';
import { ScrollProgressBar } from './MotionPrimitives';
import { SERVICES } from '../data/services';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);
  const hoverOpenedAtRef = useRef(0);
  const location = useLocation();

  const isServicesActive = location.pathname.startsWith('/services');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="brand-anchor" aria-label="AIVEXEL Home">
            <AivexelLogo size={30} />
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            >
              Home
            </NavLink>

            <div
              className="nav-dropdown-wrap"
              ref={dropdownRef}
              onMouseEnter={() => {
                if (!dropdownOpen) {
                  hoverOpenedAtRef.current = Date.now();
                  setDropdownOpen(true);
                }
              }}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                className={`nav-link ${isServicesActive ? 'is-active' : ''}`}
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                onClick={() => {
                  if (dropdownOpen && Date.now() - hoverOpenedAtRef.current < 350) {
                    return;
                  }
                  setDropdownOpen((open) => !open);
                }}
              >
                Services
                <svg
                  className={`nav-chevron ${dropdownOpen ? 'is-open' : ''}`}
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2.5 4.5L6 8L9.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <div
                className={`nav-dropdown nav-dropdown--wide ${dropdownOpen ? 'is-open' : ''}`}
                role="menu"
                aria-label="AIVEXEL services"
              >
                <div className="nav-dropdown__head">
                  <Link
                    to="/services"
                    role="menuitem"
                    className="nav-dropdown__all"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <span>Explore All 5 Services</span>
                    <span className="nav-dropdown__all-arrow" aria-hidden="true">→</span>
                  </Link>
                </div>

                <div className="nav-dropdown__list">
                  {SERVICES.map((service) => (
                    <NavLink
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                      className={({ isActive }) =>
                        `nav-dropdown__item ${isActive ? 'is-active' : ''}`
                      }
                    >
                      <span className="nav-dropdown__code">{service.code}</span>
                      <span className="nav-dropdown__body">
                        <span className="nav-dropdown__title">{service.title}</span>
                        <span className="nav-dropdown__desc">{service.summary}</span>
                      </span>
                      <span className="nav-dropdown__arrow" aria-hidden="true">
                        ↗
                      </span>
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>

            <NavLink
              to="/industries"
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            >
              Industries
            </NavLink>
            <NavLink
              to="/approach"
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            >
              Our Approach
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            >
              About
            </NavLink>
            <NavLink
              to="/demo"
              className={({ isActive }) =>
                `nav-link nav-link--demo ${isActive ? 'is-active' : ''}`
              }
            >
              Demo
            </NavLink>
          </nav>

          <div className="header-actions">
            <Link to="/contact" className="btn btn--accent btn--sm">
              Contact <span className="btn__arrow">↗</span>
            </Link>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M2.5 5H15.5M2.5 9H15.5M2.5 13H15.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <ScrollProgressBar />
      </header>

      <div
        className={`mobile-drawer-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />
      <aside
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer__group">
          <span className="mobile-drawer__label">Pages</span>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `mobile-drawer__link ${isActive ? 'is-active' : ''}`}
          >
            Home <span>→</span>
          </NavLink>
          <NavLink
            to="/services"
            end
            className={({ isActive }) => `mobile-drawer__link ${isActive ? 'is-active' : ''}`}
          >
            Services <span>→</span>
          </NavLink>
          <NavLink
            to="/industries"
            className={({ isActive }) => `mobile-drawer__link ${isActive ? 'is-active' : ''}`}
          >
            Industries <span>→</span>
          </NavLink>
          <NavLink
            to="/approach"
            className={({ isActive }) => `mobile-drawer__link ${isActive ? 'is-active' : ''}`}
          >
            Our Approach <span>→</span>
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `mobile-drawer__link ${isActive ? 'is-active' : ''}`}
          >
            About AIVEXEL <span>→</span>
          </NavLink>
          <NavLink
            to="/demo"
            className={({ isActive }) => `mobile-drawer__link ${isActive ? 'is-active' : ''}`}
          >
            Interactive Demo <span>↗</span>
          </NavLink>
        </div>

        <div className="mobile-drawer__group">
          <span className="mobile-drawer__label">Services</span>
          <div className="mobile-drawer__sub">
            <NavLink
              to="/services"
              end
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `mobile-drawer__all ${isActive ? 'is-active' : ''}`
              }
            >
              <span>Explore All 5 Services</span>
              <span aria-hidden="true">→</span>
            </NavLink>
            {SERVICES.map((service) => (
              <NavLink
                key={service.slug}
                to={`/services/${service.slug}`}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `mobile-drawer__sublink ${isActive ? 'is-active' : ''}`
                }
              >
                <span className="mobile-drawer__code">{service.code}</span>
                <span className="mobile-drawer__subbody">
                  <span className="mobile-drawer__subtitle">{service.title}</span>
                  <span className="mobile-drawer__subdesc">{service.summary}</span>
                </span>
                <span className="mobile-drawer__subarrow" aria-hidden="true">
                  ↗
                </span>
              </NavLink>
            ))}
          </div>
        </div>

        <Link to="/contact" className="btn btn--primary btn--full">
          Contact AIVEXEL <span className="btn__arrow">↗</span>
        </Link>
      </aside>
    </>
  );
}
