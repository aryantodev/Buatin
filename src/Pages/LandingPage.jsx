import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../Component/Navbar';
import Layanan from '../Component/Layanan';
import Portfolio from '../Component/Portfolio';
import CaseStudy from '../Component/CaseStudy';
import CaraKerja from '../Component/CaraKerja';
import Testimonial from '../Component/Testimonial';
import Faq from '../Component/Faq';

import Footer from '../Component/Footer';
import ScrollToTop from '../Component/ScrollToTop';
import heroImg from '../assets/Hero.png';
import './LandingPage.css';

// Counter component for animated count-up
const StatCounter = ({ target, suffix = '', decimals = 0, duration = 1500 }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const end = parseFloat(target);
    const totalSteps = 35;
    const stepTime = duration / totalSteps;
    const increment = (end - start) / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isVisible, target, duration]);

  const formattedCount = count.toFixed(decimals);

  return (
    <span ref={ref} className={`animated-stat ${isVisible ? 'animated' : ''}`}>
      <span className="stat-value">{formattedCount}</span>
      <span className="stat-suffix">{suffix}</span>
    </span>
  );
};

const LandingPage = () => {
  const location = useLocation();

  useEffect(() => {
    // Disable browser's automatic scroll restoration on reload
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    if (location.state && location.state.scrollTo) {
      setTimeout(() => {
        const el = document.querySelector(`#${location.state.scrollTo}`);
        if (el) {
          const y = el.getBoundingClientRect().top + window.pageYOffset - 25;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
      return;
    }

    // Clear any URL hash to prevent browser auto-jumping to anchor on reload
    if (window.location.hash) {
      window.history.replaceState(null, null, window.location.pathname);
    }

    // Scroll smoothly to the top (Home section) on page load/refresh
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }, [location]);

  // Scroll-reveal IntersectionObserver
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="landing-page">
      {/* Navbar Component */}
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-container">
          {/* Left Column: Text & CTA */}
          <div className="hero-content">
            <div className="hero-badge reveal-on-scroll reveal-up delay-1">
              <span className="badge-dot"></span>
              <span>PREMIUM DIGITAL AGENCY</span>
            </div>

            <h1 className="hero-title reveal-on-scroll reveal-up delay-2">
              Punya Ide? <span className="highlight-text">BUATIN.</span>
            </h1>

            <p className="hero-subtitle reveal-on-scroll reveal-up delay-3">
              Kami bantu mengubah ide dan kebutuhanmu menjadi website dan solusi digital
              yang profesional, modern, dan siap digunakan.
            </p>

            <div className="hero-cta-group reveal-on-scroll reveal-up delay-4">
              <a
                href="https://wa.me/6282111485562?text=Halo%20Buatin!%20Saya%20ingin%20konsultasi%20mengenai%20project%20saya.%20Boleh%20dibantu%3F%20%F0%9F%98%8A"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Konsultasi Gratis
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a
                href="#portfolio"
                className="btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.querySelector('#portfolio');
                  if (el) {
                    const y = el.getBoundingClientRect().top + window.pageYOffset - 25;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                  }
                }}
              >
                Lihat Portfolio
              </a>
            </div>

            <div className="hero-features reveal-on-scroll reveal-up delay-5">
              <div className="feature-item">
                <svg
                  className="feature-check"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0D57E2"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <span>Konsultasi Gratis</span>
              </div>
              <div className="feature-item">
                <svg
                  className="feature-check"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0D57E2"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <span>Proses Transparan</span>
              </div>
              <div className="feature-item">
                <svg
                  className="feature-check"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0D57E2"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <span>Custom Sesuai Kebutuhan</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Showcase Image */}
          <div className="hero-image-wrapper reveal-on-scroll reveal-right delay-3">
            <img src={heroImg} alt="Buatin Hero Showcase" className="hero-image" />
          </div>
        </div>
      </section>

      {/* Stats Banner Section */}
      <section className="stats-banner-section">
        <div className="stats-banner-container">
          <h2 className="stats-banner-title reveal-on-scroll reveal-up">
            Membangun Digital Experience yang Berarti.
          </h2>
          <div className="stats-banner-grid">
            <div className="stats-banner-item reveal-on-scroll reveal-scale delay-1">
              <h3 className="stats-number">
                <StatCounter target={30} suffix="+" />
              </h3>
              <p className="stats-label">PROJECT</p>
            </div>
            <div className="stats-banner-item reveal-on-scroll reveal-scale delay-2">
              <h3 className="stats-number">
                <StatCounter target={30} suffix="+" />
              </h3>
              <p className="stats-label">CLIENT</p>
            </div>
            <div className="stats-banner-item reveal-on-scroll reveal-scale delay-3">
              <h3 className="stats-number">
                <StatCounter target={10} suffix="+" />
              </h3>
              <p className="stats-label">DIGITAL SOLUTIONS</p>
            </div>
            <div className="stats-banner-item reveal-on-scroll reveal-scale delay-4">
              <h3 className="stats-number">
                <StatCounter target={4.9} suffix="/5" decimals={1} />
              </h3>
              <p className="stats-label">SATISFACTION</p>
            </div>
          </div>
        </div>
      </section>

      {/* Layanan Section Component */}
      <Layanan />

      {/* Portfolio Section Component */}
      <Portfolio />

      {/* Case Study Highlights Section Component */}
      <CaseStudy />

      {/* Cara Kerja (Dari Ide Jadi Nyata) Component */}
      <CaraKerja />

      {/* Testimonial (Apa Kata Mereka?) Component */}
      <Testimonial />

      {/* FAQ Section Component */}
      <Faq />



      {/* Footer Component */}
      <Footer />

      {/* Floating Scroll To Top Button */}
      <ScrollToTop />
    </div>
  );
};

export default LandingPage;
