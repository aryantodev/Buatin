import React from 'react';
import logoBuatin from '../assets/logoBuatin.png';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-container">
        {/* 4 Column Top Grid */}
        <div className="footer-grid">
          {/* Column 1: Brand Info */}
          <div className="footer-col brand-col">
            <div className="footer-brand">
              <img src={logoBuatin} alt="BUATIN Logo" className="footer-brand-logo" />
              <span className="footer-brand-name">BUATIN</span>
            </div>
            <p className="footer-brand-desc">
              Digital Agency premium di Indonesia yang berdedikasi membangun solusi
              teknologi terbaik untuk kemajuan bisnis Anda.
            </p>
            <div className="social-icons">
              <a href="#home" className="social-btn" aria-label="Website">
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
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10z" />
                </svg>
              </a>
              <a href="mailto:halo@buatin.id" className="social-btn" aria-label="Email">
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
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Layanan */}
          <div className="footer-col">
            <h4 className="footer-col-title">LAYANAN</h4>
            <ul className="footer-links">
              <li>
                <a href="#layanan">Web Development</a>
              </li>
              <li>
                <a href="#layanan">UI/UX Design</a>
              </li>
              <li>
                <a href="#layanan">Custom Software</a>
              </li>
              <li>
                <a href="#layanan">SEO Optimization</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Perusahaan */}
          <div className="footer-col">
            <h4 className="footer-col-title">PERUSAHAAN</h4>
            <ul className="footer-links">
              <li>
                <a href="#testimonial">Testimonial</a>
              </li>
              <li>
                <a href="#portfolio">Portfolio</a>
              </li>
              <li>
                <a href="#home">Karir</a>
              </li>
              <li>
                <a href="#home">Blog</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Kebijakan */}
          <div className="footer-col">
            <h4 className="footer-col-title">LEGAL & KEBIJAKAN</h4>
            <ul className="footer-links">
              <li>
                <a href="#home">Privacy Policy</a>
              </li>
              <li>
                <a href="#home">Terms of Service</a>
              </li>
              <li>
                <a href="#home">Cookie Policy</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="footer-bottom">
          <p className="copyright-text">
            © 2026 BUATIN Digital Agency. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
