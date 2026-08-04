import React from 'react';
import './CaraKerja.css';

const CaraKerja = () => {
  const steps = [
    {
      id: 1,
      title: 'Ceritakan',
      description: 'Sampaikan ide, kebutuhan, dan target bisnis Anda kepada kami.',
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      id: 2,
      title: 'Diskusikan',
      description: 'Kami formulasikan solusi teknis dan desain terbaik untuk kebutuhan Anda.',
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      id: 3,
      title: 'Kerjakan',
      description: 'Tim ahli kami membangun sistem Anda dengan standar kualitas tertinggi.',
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      ),
    },
    {
      id: 4,
      title: 'Launch',
      description: 'Website atau sistem Anda siap digunakan dan dipublikasikan ke dunia.',
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.71 1.26-1.5 1.76-2.34L17.5 8.92a2.83 2.83 0 0 0-4-4l-8.24 8.24c-.84.5-1.63 1.05-2.34 1.76z" />
          <path d="M15 5l4 4" />
        </svg>
      ),
    },
  ];

  return (
    <section className="carakerja-section" id="cara-kerja">
      <div className="carakerja-container">
        <h2 className="carakerja-title reveal-on-scroll reveal-up">Dari Ide Jadi Nyata</h2>

        <div className="carakerja-steps-wrapper">
          {/* Connecting Line behind icons */}
          <div className="connecting-line"></div>

          <div className="steps-grid">
            {steps.map((step, idx) => (
              <div className={`step-card reveal-on-scroll reveal-up delay-${idx + 1}`} key={step.id}>
                <div className="icon-circle">{step.icon}</div>
                <h3 className="step-heading">{step.title}</h3>
                <p className="step-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaraKerja;
