import React from 'react';
import portfolioCoffee from '../assets/portfolio_coffee.png';
import portfolioArchitecture from '../assets/portfolio_architecture.png';
import portfolioDashboard from '../assets/portfolio_dashboard.png';
import portfolioEdukasi from '../assets/portfolio_edukasi.png';
import portfolioSilab from '../assets/portfolio_silab-ntdk.png';
import './Portfolio.css';

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: 'Brew & Beans Coffee Shop',
      category: 'Landing Page • UI/UX Design',
      image: portfolioCoffee,
      alt: 'Brew & Beans Coffee Shop Showcase',
    },
    {
      id: 2,
      title: 'Sistem Informasi EduKasi',
      category: 'Information System • Custom Dev',
      image: portfolioEdukasi,
      alt: 'Sistem Informasi EduKasi Showcase',
    },
    {
      id: 3,
      title: 'SILAB NTDK',
      category: 'Sistem Informasi Laboratorium • Web App',
      image: portfolioSilab,
      alt: 'SILAB NTDK Showcase',
    },
  ];

  return (
    <section className="portfolio-section" id="portfolio">
      <div className="portfolio-container">
        {/* Section Header */}
        <div className="portfolio-header reveal-on-scroll reveal-up">
          <h2 className="portfolio-title">Yang Sudah Kami Buatin.</h2>
          <p className="portfolio-subtitle">
            Setiap proyek adalah dedikasi kami untuk memberikan kualitas terbaik dan
            fungsionalitas yang maksimal.
          </p>
        </div>

        {/* 2x2 Portfolio Grid */}
        <div className="portfolio-grid">
          {projects.map((project, idx) => (
            <div key={project.id} className={`portfolio-card reveal-on-scroll reveal-up delay-${(idx % 2) + 1}`}>
              <div className="portfolio-image-box">
                <img
                  src={project.image}
                  alt={project.alt}
                  className="portfolio-image"
                  loading="lazy"
                />
              </div>
              <div className="portfolio-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-category">{project.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
