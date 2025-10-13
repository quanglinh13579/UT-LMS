import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Banner() {
  return (
    <section
        className="d-flex flex-wrap align-items-center justify-content-center w-100"
      style={{
        backgroundColor: "#EBF9FF",
        padding: "24px 72px 140px",
        marginTop: "0", 
        marginBottom: "50px",
        width: "100vw",
        position: "relative",
        left: "50%",
        right: "50%",
        marginLeft: "-50vw", // ⚙️ đảm bảo full width thật sự (vượt container)
        marginRight: "-50vw", 
      }}
    >

      <div
        className="flex-grow-1"
        style={{
          flex: "1",
          marginBottom: "0",
        }}
      >
        <h2
          style={{
            fontSize: "55px",
            fontWeight: 700,
            color: "#0980B7",
            lineHeight: "72px",
            marginBottom: "48px",
            fontFamily: "'Noto Sans JP', sans-serif",
          }}
          className="text-start text-lg-start text-md-center"
        >
          <span className="d-block">学びと教えることの</span>
          <span className="d-block">喜び...</span>
        </h2>

        <p
          style={{
            fontSize: "18px",
            lineHeight: "26px",
            color: "#343A40",
            marginBottom: "48px",
            fontWeight: 500,
            fontFamily: "'Noto Sans JP', sans-serif",
          }}
          className="text-lg-start text-md-center"
        >
          UT LMSは、講師がビデオコース、ライブクラス、テキスト
          <br />
          コースを作成・公開して収益を得られるようにし、学生が最も
          <br />
          簡単な方法で学習できるよう支援する、充実した教育プラット
          <br />
          フォームです。
        </p>

        <div
          className="d-flex align-items-center shadow-sm bg-white border"
          style={{
            width: "505px",
            maxWidth: "100%",
            height: "68px",
            borderRadius: "50px",
            padding: "12px 16px",
            gap: "1rem",
          }}
        >
          <input
            type="text"
            placeholder="コース、講師を検索"
            className="form-control border-0 shadow-none"
            style={{
              flex: "1",
              fontSize: "16px",
              lineHeight: "24px",
              fontWeight: 500,
              color: "#6C757D",
              fontFamily: "'Noto Sans JP', sans-serif",
              borderRadius: "60px",
              paddingLeft: "12px",
              paddingRight: "12px",
            }}
          />

          <button
            type="submit"
            className="btn text-white border-0"
            style={{
              width: "80px",
              height: "44px",
              backgroundColor: "#45B6EB",
              fontSize: "16px",
              fontWeight: 500,
              borderRadius: "24px",
              fontFamily: "'Noto Sans JP', sans-serif",
              boxShadow: "0 2px 6px rgba(165, 141, 141, 0.16)",
              transition: "background-color 0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "rgba(9,128,183,1)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#45B6EB")
            }
          >
            検索
          </button>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ flex: "1" }}
      >
        <img
          src="/image/Group 1000004723.png"
          alt="banner"
          className="img-fluid"
          style={{
            maxWidth: "100%",
            display: "block",
            transform: "translateX(10px) translateY(-5px)",
          }}
        />
      </div>

      {/* RESPONSIVE - chỉ cần CSS media queries */}
      <style>{`
        @media (max-width: 1024px) {
          section {
            flex-direction: column !important;
            text-align: center !important;
          }
          h2 {
            font-size: 36px !important;
            line-height: 44px !important;
          }
          p {
            font-size: 18px !important;
            line-height: 24px !important;
          }
        }
        @media (max-width: 683px) {
          section {
            padding: 16px 24px !important;
          }
          h2 {
            font-size: 34px !important;
            line-height: 40px !important;
          }
          p {
            font-size: 18px !important;
            line-height: 24px !important;
          }
          .shadow-sm {
            width: 100% !important;
            height: 56px !important;
          }
        }
      `}</style>
    </section>
  );
}
