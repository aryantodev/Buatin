import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import ScrollToTop from '../Component/ScrollToTop';
import './DetailLayanan.css';

const DetailLayanan = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleKonsultasiClick = (e) => {
    e.preventDefault();
    window.open('https://wa.me/6282111485562?text=Halo%20Buatin!%20Saya%20ingin%20konsultasi%20mengenai%20project%20saya.%20Boleh%20dibantu%3F%20%F0%9F%98%8A', '_blank', 'noopener,noreferrer');
  };

  const handlePortfolioClick = (e) => {
    e.preventDefault();
    navigate('/', { state: { scrollTo: 'portfolio' } });
  };

  const servicesData = [
    {
      id: 1,
      title: 'Website Development',
      description:
        'Pembuatan website custom yang profesional untuk membangun kehadiran digital yang kuat bagi brand atau personal brand Anda.',
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0D57E2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10z" />
        </svg>
      ),
      items: [
        'Company Profile',
        'Landing Page',
        'Website UMKM',
        'Personal Portfolio',
        'Organization Website',
        'E-Commerce Website',
        'Custom Website',
      ],
    },
    {
      id: 2,
      title: 'Web App & System',
      description:
        'Digitalisasi proses bisnis Anda dengan aplikasi web kompleks dan sistem manajemen internal yang terukur dan efisien.',
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0D57E2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
        </svg>
      ),
      items: [
        'Web Application',
        'Sistem Informasi',
        'Dashboard & Admin Panel',
        'Custom Application',
        'Management System',
        'Internal Business System',
      ],
    },
    {
      id: 3,
      title: 'UI/UX & Design',
      description:
        'Menciptakan pengalaman pengguna yang intuitif dan visual yang modern untuk meningkatkan kredibilitas produk digital Anda.',
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0D57E2"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19l7-7 3 3-7 7-3-3z" />
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
          <path d="M2 2l7.586 7.586" />
          <circle cx="11" cy="11" r="2" />
        </svg>
      ),
      items: [
        'UI/UX Design',
        'Website Redesign',
        'Responsive Web Design',
        'Design Implementation',
        'Figma to Website',
        'Design System',
      ],
    },
    {
      id: 4,
      title: 'Programming & Technical',
      description:
        'Bantuan teknis mendalam untuk kebutuhan pengembangan back-end, integrasi sistem, dan penyelesaian masalah teknis yang kompleks.',
      icon: (
        <svg
          width="22"
          height="22"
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
      items: [
        'Programming Assistance',
        'Debugging & Bug Fixing',
        'Code Review',
        'REST API Development',
        'Database Development',
        'API & 3rd-party Integration',
      ],
    },
    {
      id: 5,
      title: 'Maintenance & Support',
      description:
        'Layanan purna jual untuk memastikan website atau aplikasi Anda tetap aman, cepat, dan selalu up-to-date mengikuti perkembangan teknologi.',
      icon: (
        <svg
          width="22"
          height="22"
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
      items: [
        'Website Maintenance',
        'Feature Updates',
        'Performance Optimization',
        'Migration & SSL Setup',
        'Basic SEO & Analytics',
        'Technical Consultation',
      ],
    },
  ];

  return (
    <div className="detail-layanan-page">
      {/* Header Navbar Component */}
      <Navbar />

      {/* Hero Header */}
      <section className="detail-hero-section">
        <div className="detail-hero-container">
          <div className="detail-eyebrow-badge">OUR SOLUTIONS</div>
          <h1 className="detail-hero-title">Layanan Kami</h1>
          <p className="detail-hero-subtitle">
            Solusi digital komprehensif untuk mewujudkan ide Anda menjadi produk nyata.
            Kami menggabungkan keahlian teknis dengan strategi bisnis yang tajam.
          </p>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="detail-grid-section">
        <div className="detail-grid-container">
          <div className="detail-cards-grid">
            {servicesData.map((service) => (
              <div key={service.id} className="detail-card">
                <div className="detail-card-header">
                  <div className="detail-icon-circle">{service.icon}</div>
                  <h3 className="detail-card-title">{service.title}</h3>
                  <p className="detail-card-desc">{service.description}</p>
                </div>

                <div className="detail-card-items">
                  {service.items.map((item, idx) => (
                    <div key={idx} className="check-item">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#0D57E2"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 8 12 12 14 14" />
                        <path d="M9 12l2 2 4-4" />
                      </svg>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <button
                  className="btn-diskusi-project"
                  onClick={handleKonsultasiClick}
                >
                  Diskusi Project
                  <svg
                    width="16"
                    height="16"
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
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="detail-cta-section">
        <div className="detail-cta-container">
          <div className="detail-cta-card">
            <h2 className="detail-cta-title">Punya Ide yang Mau Dibuat?</h2>
            <p className="detail-cta-subtitle">
              Jangan biarkan ide cemerlang Anda terhenti. Konsultasikan dengan tim ahli
              kami secara gratis dan cari tahu bagaimana kami bisa membantu Anda
              mewujudkannya.
            </p>
            <div className="detail-cta-buttons">
              <button
                className="btn-cta-primary"
                onClick={handleKonsultasiClick}
              >
                Mulai Konsultasi
              </button>
              <button
                className="btn-cta-secondary"
                onClick={handlePortfolioClick}
              >
                Lihat Portfolio
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Component */}
      <Footer />

      {/* Floating Scroll To Top Button */}
      <ScrollToTop />
    </div>
  );
};

export default DetailLayanan;
