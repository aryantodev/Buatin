import React, { useState } from 'react';
import './Faq.css';

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Berapa lama waktu pembuatan website?',
      answer:
        'Waktu pembuatan bervariasi tergantung pada kompleksitas proyek. Untuk Landing Page atau Company Profile sederhana umumnya membutuhkan waktu 3–7 hari kerja, sedangkan Web App atau Sistem Informasi custom membutuhkan waktu 2–4 minggu.',
    },
    {
      question: 'Apakah bisa buat fitur custom di website?',
      answer:
        'Tentu saja! Kami memprioritaskan fleksibilitas. Seluruh alur kerja, fitur, integrasi API, payment gateway, hingga sistem manajemen internal dapat disesuaikan 100% sesuai dengan kebutuhan bisnis Anda.',
    },
    {
      question: 'Bagaimana dengan biaya konsultasinya?',
      answer:
        'Konsultasi awal di BUATIN 100% GRATIS tanpa dipungut biaya apapun. Anda cukup menceritakan ide atau masalah bisnis Anda, dan kami akan membantu memberikan rekomendasi solusi teknis beserta estimasi anggarannya.',
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <h2 className="faq-title reveal-on-scroll reveal-up">Tanya BUATIN (FAQ)</h2>

        <div className="faq-accordion">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`reveal-on-scroll reveal-up delay-${index + 1}`}
              >
                <div
                  className={`faq-item ${isOpen ? 'open' : ''}`}
                  onClick={() => toggleFaq(index)}
                >
                  <div className="faq-header">
                    <h3 className="faq-question">{faq.question}</h3>
                    <div className="faq-icon-box">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`chevron-icon ${isOpen ? 'rotated' : ''}`}
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="faq-body">
                      <p className="faq-answer">{faq.answer}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
