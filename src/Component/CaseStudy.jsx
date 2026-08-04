import React from 'react';
import caseStudyImg from '../assets/case_study.png';
import './CaseStudy.css';

const CaseStudy = () => {
  return (
    <section className="casestudy-section" id="case-study">
      <div className="casestudy-container">
        <div className="casestudy-card reveal-on-scroll reveal-up">
          {/* Decorative Watermark Icon */}
          <div className="watermark-bg">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="40" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="6" />
              <path
                d="M35 50L45 60L65 40"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Left Column: Case Study Text Details */}
          <div className="casestudy-content">
            <span className="casestudy-eyebrow">CASE STUDY HIGHLIGHTS</span>
            <h2 className="casestudy-title">Dari Masalah Jadi Solusi</h2>

            <div className="casestudy-steps">
              {/* Step 1 */}
              <div className="step-item reveal-on-scroll reveal-left delay-1">
                <div className="step-badge">1</div>
                <div className="step-info">
                  <h3 className="step-title">Challenge</h3>
                  <p className="step-description">
                    Client memiliki sistem manual yang lambat dan sering terjadi
                    kesalahan data yang berujung pada kerugian finansial.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="step-item reveal-on-scroll reveal-left delay-2">
                <div className="step-badge">2</div>
                <div className="step-info">
                  <h3 className="step-title">Solution</h3>
                  <p className="step-description">
                    Kami membangun Dashboard Real-time tersinkronisasi yang
                    mengotomatisasi seluruh alur kerja operasional.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="step-item reveal-on-scroll reveal-left delay-3">
                <div className="step-badge">3</div>
                <div className="step-info">
                  <h3 className="step-title">Result</h3>
                  <p className="step-description">
                    Efisiensi meningkat 60%, kesalahan data nol persen, dan
                    pertumbuhan profit yang signifikan dalam 3 bulan pertama.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Case Study Image Showcase */}
          <div className="casestudy-image-wrapper reveal-on-scroll reveal-right delay-2">
            <div className="image-frame">
              <img
                src={caseStudyImg}
                alt="Case Study Dashboard Transformation Showcase"
                className="casestudy-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
