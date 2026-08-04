import React from 'react';
import './Testimonial.css';

const Testimonial = () => {
  const reviews = [
    {
      id: 1,
      rating: 5,
      comment:
        '“Kerja sama yang luar biasa. BUATIN mengerti visi kami dari awal dan mengeksekusinya dengan sangat rapi. Hasilnya melampaui ekspektasi.”',
      author: 'Brian',
      role: 'Direktorat Jendral Pajak',
    },
    {
      id: 2,
      rating: 5,
      comment:
        '“Dukungan teknis yang cepat dan profesional. Kami sangat terbantu dalam mengembangkan custom system untuk operasional kantor kami.”',
      author: 'Kokom Kumalasari',
      role: 'Bagian Laboratorium Analisis',
    },
  ];

  return (
    <section className="testimonial-section" id="testimonial">
      <div className="testimonial-container">
        {/* Header */}
        <div className="testimonial-header reveal-on-scroll reveal-up">
          <h2 className="testimonial-title">Apa Kata Mereka?</h2>
          <p className="testimonial-subtitle">
            Kepuasan klien adalah prioritas utama kami.
          </p>
        </div>

        {/* 3 Column Grid */}
        <div className="testimonial-grid">
          {reviews.map((review, idx) => (
            <div key={review.id} className={`testimonial-card reveal-on-scroll reveal-up delay-${idx + 1}`}>
              {/* Star Rating */}
              <div className="stars-container">
                {[...Array(review.rating)].map((_, i) => (
                  <svg
                    key={i}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0D57E2"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>

              {/* Comment text */}
              <p className="review-comment">{review.comment}</p>

              {/* User Profile */}
              <div className="review-author-box">
                <div className="avatar-circle"></div>
                <div className="author-details">
                  <h4 className="author-name">{review.author}</h4>
                  <p className="author-role">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
