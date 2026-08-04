import React from 'react';
import { Link } from 'react-router-dom';
import './Layanan.css';

const Layanan = () => {
  const servicesList = [
    {
      number: '01',
      title: 'Website Development',
      description: 'Membangun kehadiran digital yang kuat dan profesional untuk brand Anda.',
      tags: 'Company Profile · Landing Page · Portfolio · E-Commerce',
      link: '/detail-layanan',
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0D57E2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
    },
    {
      number: '02',
      title: 'Web App & System',
      description: 'Otomatisasi bisnis dengan sistem manajemen internal yang cerdas.',
      tags: 'Admin Panel · Dashboard · Management System',
      link: '/detail-layanan',
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0D57E2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="2" y1="8" x2="22" y2="8" />
          <line x1="6" y1="5" x2="6.01" y2="5" />
          <line x1="9" y1="5" x2="9.01" y2="5" />
        </svg>
      ),
    },
    {
      number: '03',
      title: 'UI/UX & Design',
      description: 'Desain antarmuka yang memukau dengan pengalaman pengguna yang intuitif.',
      tags: 'Figma to Web · Redesign · Design System',
      link: '/detail-layanan',
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0D57E2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
          <line x1="2" y1="12" x2="22" y2="12" />
        </svg>
      ),
    },
    {
      number: '04',
      title: 'Programming & Technical',
      description: 'Bantuan teknis mendalam untuk memastikan kode Anda berjalan tanpa cela.',
      tags: 'Bug Fixing · REST API · API Integration · Code Review',
      link: '/detail-layanan',
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0D57E2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
    },
    {
      number: '05',
      title: 'Maintenance & Support',
      description: 'Memastikan ekosistem digital Anda tetap aman, cepat, dan selalu up-to-date.',
      tags: 'SEO · Hosting/Domain · SSL · Security Updates',
      link: '/detail-layanan',
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0D57E2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="services-section" id="layanan">
      <div className="services-container">
        {/* Section Header */}
        <div className="services-header reveal-on-scroll reveal-up">
          <div className="header-left">
            <h2 className="services-title">Apa yang Bisa Kami Buatin?</h2>
            <p className="services-subtitle">
              Solusi digital menyeluruh untuk membantu bisnis Anda berkembang di era
              digital.
            </p>
          </div>
          <Link to="/detail-layanan" className="see-all-link">
            Lihat Detail Semua Layanan
            <svg
              width="18"
              height="18"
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
          </Link>
        </div>

        {/* Services Cards Grid */}
        <div className="services-cards-grid">
          {servicesList.map((service, idx) => (
            <div className={`service-card reveal-on-scroll reveal-up delay-${(idx % 3) + 1}`} key={service.number}>
              <div className="card-top">
                <span className="card-number">{service.number}</span>
                <div className="card-icon-box">{service.icon}</div>
              </div>
              <h3 className="card-title">{service.title}</h3>
              <p className="card-description">{service.description}</p>
              <p className="card-tags">{service.tags}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="services-cta-banner reveal-on-scroll reveal-scale">
          <div className="cta-banner-content">
            <h3 className="cta-banner-title">
              Belum tahu layanan mana yang kamu butuhkan?
            </h3>
            <p className="cta-banner-subtitle">
              Ceritakan kebutuhanmu, kami bantu rekomendasikan solusi yang paling
              sesuai.
            </p>
          </div>
          <a
            href="https://wa.me/6282111485562?text=Halo%20Buatin!%20Saya%20ingin%20konsultasi%20mengenai%20project%20saya.%20Boleh%20dibantu%3F%20%F0%9F%98%8A"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta-white"
          >
            Konsultasi Gratis
            <svg
              width="18"
              height="18"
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
        </div>
      </div>
    </section>
  );
};

export default Layanan;
