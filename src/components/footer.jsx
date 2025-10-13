import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Footer() {
  return (
    <section
      className="d-flex align-items-center justify-content-center text-center w-100"
      style={{
        backgroundColor: "rgba(69,182,235,1)",
        padding: "50px 20px",
        color: "#fff",
      }}
    >
      <div
        className="mx-auto d-flex flex-column align-items-center justify-content-center"
        style={{ maxWidth: "900px", height: "auto" }}
      >
        {/* Tiêu đề */}
        <h3
          style={{
            fontWeight: 700,
            fontSize: "24px",
            lineHeight: "30px",
            marginBottom: "8px",
            fontFamily: "'Noto Sans JP', sans-serif",
          }}
          className="mb-2"
        >
          本当に大切なことに集中 - 創造的で役立つレッスンを。
        </h3>

        {/* Đoạn mô tả */}
        <p
          style={{
            fontWeight: 400,
            fontSize: "14px",
            lineHeight: "22px",
            fontFamily: "'Noto Sans JP', sans-serif",
          }}
          className="mb-0"
        >
          <span className="d-block">
            学習の機会を広げ、地理的な障壁を打ち破り、学習者に柔軟性をもたらすうえで
          </span>
          <span className="d-block">
            のテクノロジーの役割を重視し、学びをより簡単かつ効果的なものにします。
          </span>
        </p>
      </div>

      {/* Responsive CSS nội bộ */}
      <style>{`
        @media (max-width: 624px) {
          h3 {
            font-size: 18px !important;
            line-height: 26px !important;
          }
          p {
            font-size: 13px !important;
            line-height: 20px !important;
          }
        }

        @media (max-width: 529px) {
          h3 {
            font-size: 14px !important;
            line-height: 20px !important;
          }
          p {
            font-size: 10px !important;
            line-height: 16px !important;
          }
        }
      `}</style>
    </section>
  );
}
