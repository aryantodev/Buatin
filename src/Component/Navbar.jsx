import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import logoBuatin from '../assets/logoBuatin.png';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('Home');
  const [layananDropdownOpen, setLayananDropdownOpen] = useState(false);
  const [mobileLayananOpen, setMobileLayananOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/detail-layanan') {
      setActiveNav('Detail Layanan');
    }
  }, [location.pathname]);

  // Close floating menu when window is resized to desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setIsOpen(false);
        setLayananDropdownOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent scrolling on body when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Cara Kerja', href: '#cara-kerja' },
    { name: 'Testimonial', href: '#testimonial' },
    { name: 'FAQ', href: '#faq' },
  ];

  const handleNavClick = (e, link) => {
    if (e) e.preventDefault();
    setActiveNav(link.name);
    setIsOpen(false);
    setLayananDropdownOpen(false);

    if (link.to) {
      navigate(link.to);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (location.pathname !== '/') {
      if (link.name === 'Home' || link.href === '#home') {
        navigate('/');
      } else {
        navigate('/', { state: { scrollTo: link.href.replace('#', '') } });
      }
      return;
    }

    if (link.name === 'Home' || link.href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const targetElement = document.querySelector(link.href);
      if (targetElement) {
        const yOffset = -25;
        const y = targetElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  const isLayananActive =
    activeNav === 'Layanan' ||
    activeNav === 'Detail Layanan' ||
    location.pathname === '/detail-layanan';

  return (
    <header className="navbar-wrapper">
      <nav className="navbar-container">
        {/* Brand Logo & Name */}
        <a
          href="#home"
          className="navbar-brand"
          onClick={(e) => handleNavClick(e, { name: 'Home', href: '#home' })}
        >
          <img src={logoBuatin} alt="BUATIN Logo" className="brand-logo-img" />
          <span className="brand-name">BUATIN</span>
        </a>

        {/* Desktop Links */}
        <ul className="navbar-menu">
          <li key="Home" className="navbar-item">
            <a
              href="#home"
              className={`navbar-link ${activeNav === 'Home' && location.pathname === '/' ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, { name: 'Home', href: '#home' })}
            >
              Home
            </a>
          </li>

          {/* Layanan Dropdown Item */}
          <li
            className="navbar-item dropdown-item"
            onMouseEnter={() => setLayananDropdownOpen(true)}
            onMouseLeave={() => setLayananDropdownOpen(false)}
          >
            <a
              href="#layanan"
              className={`navbar-link dropdown-trigger ${isLayananActive ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, { name: 'Layanan', href: '#layanan' })}
            >
              Layanan
              <svg
                className={`dropdown-chevron ${layananDropdownOpen ? 'open' : ''}`}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </a>

            <div className={`dropdown-menu ${layananDropdownOpen ? 'show' : ''}`}>
              <a
                href="#layanan"
                className={`dropdown-link ${activeNav === 'Layanan' && location.pathname === '/' ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, { name: 'Layanan', href: '#layanan' })}
              >
                <div className="dropdown-icon-box">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  </svg>
                </div>
                <div className="dropdown-link-content">
                  <span className="dropdown-link-title">Layanan</span>
                  <span className="dropdown-link-desc">Ringkasan layanan utama kami</span>
                </div>
              </a>

              <a
                href="/detail-layanan"
                className={`dropdown-link ${location.pathname === '/detail-layanan' ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, { name: 'Detail Layanan', to: '/detail-layanan' })}
              >
                <div className="dropdown-icon-box">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </div>
                <div className="dropdown-link-content">
                  <span className="dropdown-link-title">Detail Layanan</span>
                  <span className="dropdown-link-desc">Penjelasan lengkap tiap paket & fitur</span>
                </div>
              </a>
            </div>
          </li>

          {navLinks.slice(1).map((link) => (
            <li key={link.name} className="navbar-item">
              <a
                href={link.href}
                className={`navbar-link ${activeNav === link.name && location.pathname === '/' ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, link)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="navbar-cta-container">
          <a
            href="https://wa.me/6282111485562?text=Halo%20Buatin!%20Saya%20ingin%20konsultasi%20mengenai%20project%20saya.%20Boleh%20dibantu%3F%20%F0%9F%98%8A"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-konsultasi"
          >
            Konsultasi Gratis
          </a>
        </div>

        {/* Hamburger / Close Button for Mobile */}
        <button
          className={`hamburger-btn ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </nav>

      {/* Backdrop overlay for mobile menu */}
      <div
        className={`mobile-backdrop ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Floating Mobile Menu */}
      <div className={`floating-mobile-menu ${isOpen ? 'active' : ''}`}>
        <div className="floating-menu-header">
          <div className="mobile-brand">
            <img src={logoBuatin} alt="BUATIN Logo" className="brand-logo-img-mobile" />
            <span className="mobile-brand-title">BUATIN</span>
          </div>
          <button
            className="mobile-close-btn"
            onClick={() => setIsOpen(false)}
            aria-label="Tutup menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <ul className="floating-menu-list">
          <li key="Home">
            <a
              href="#home"
              className={`floating-menu-link ${activeNav === 'Home' && location.pathname === '/' ? 'active' : ''}`}
              onClick={(e) => handleNavClick(e, { name: 'Home', href: '#home' })}
            >
              Home
              {activeNav === 'Home' && location.pathname === '/' && (
                <span className="active-dot"></span>
              )}
            </a>
          </li>

          {/* Mobile Layanan Accordion */}
          <li className="mobile-dropdown-group">
            <button
              type="button"
              className={`floating-menu-link mobile-dropdown-trigger ${isLayananActive ? 'active' : ''}`}
              onClick={() => setMobileLayananOpen(!mobileLayananOpen)}
            >
              <span>Layanan</span>
              <svg
                className={`mobile-chevron ${mobileLayananOpen ? 'open' : ''}`}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {mobileLayananOpen && (
              <div className="mobile-submenu">
                <a
                  href="#layanan"
                  className={`mobile-submenu-link ${activeNav === 'Layanan' && location.pathname === '/' ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, { name: 'Layanan', href: '#layanan' })}
                >
                  <span className="mobile-submenu-dot"></span>
                  <span>Layanan</span>
                </a>
                <a
                  href="/detail-layanan"
                  className={`mobile-submenu-link ${location.pathname === '/detail-layanan' ? 'active' : ''}`}
                  onClick={(e) => handleNavClick(e, { name: 'Detail Layanan', to: '/detail-layanan' })}
                >
                  <span className="mobile-submenu-dot"></span>
                  <span>Detail Layanan</span>
                </a>
              </div>
            )}
          </li>

          {navLinks.slice(1).map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={`floating-menu-link ${activeNav === link.name && location.pathname === '/' ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, link)}
              >
                {link.name}
                {activeNav === link.name && location.pathname === '/' && (
                  <span className="active-dot"></span>
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="floating-menu-footer">
          <a
            href="https://wa.me/6282111485562?text=Halo%20Buatin!%20Saya%20ingin%20konsultasi%20mengenai%20project%20saya.%20Boleh%20dibantu%3F%20%F0%9F%98%8A"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-konsultasi mobile-cta-btn"
            onClick={() => setIsOpen(false)}
          >
            Konsultasi Gratis
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

