import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Footers() {
  return (
    <section
      className="text-white w-100"
      style={{
        backgroundColor: "rgba(1,78,114,1)",
        padding: "48px 169px",
      }}
    >
      <div className="container-fluid px-0">
        <div className="row gy-4 gx-5">
          {/* Cột 1 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="d-flex flex-column text-start gap-4">
              <a href="#" className="d-flex align-items-center">
                <img
                  src="/image/Logo.png"
                  alt="Logo"
                  width="40"
                  height="40"
                  className="me-2"
                />
              </a>

              <ul className="list-unstyled mb-0">
                <li className="mb-2">
                  <a href="#" className="text-white text-decoration-none fw-normal fs-6">
                    会社概要
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white text-decoration-none fw-normal fs-6">
                    ニュースセンタ
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white text-decoration-none fw-normal fs-6">
                    採用情報
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white text-decoration-none fw-normal fs-6">
                    ビジョン
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Cột 2 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="d-flex flex-column text-start gap-4">
              <h3 className="fw-bold fs-5 mb-0">特徴</h3>
              <ul className="list-unstyled mb-0">
                <li className="mb-2">
                  <a href="#" className="text-white text-decoration-none fw-normal fs-6">
                    いつでもどこでも学習可能
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white text-decoration-none fw-normal fs-6">
                    自分のペースで学べる
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white text-decoration-none fw-normal fs-6">
                    豊富な教材とコンテンツ
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white text-decoration-none fw-normal fs-6">
                    録画された授業の視聴
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white text-decoration-none fw-normal fs-6">
                    インタラクティブな学習体験
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Cột 3 */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="d-flex flex-column text-start gap-4">
              <h3 className="fw-bold fs-5 mb-0">フォローしてください</h3>
              <div className="d-flex align-items-center">
                <a href="#" className="text-white fs-5 me-3">
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="#" className="text-white fs-5 me-3">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="text-white fs-5">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Dòng cuối */}
        <div
          className="border-top border-white mt-5 pt-3 d-flex flex-wrap justify-content-between align-items-center"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.2)",
            fontSize: "13px",
          }}
        >
          {/* Bên trái */}
          <div className="d-flex align-items-center gap-2">
            <img src="/image/Logo.png" alt="Logo" width="24" height="24" />
            <span>
              学習管理システムプラットフォームに関するすべての権利を留保します。
            </span>
          </div>

          {/* Bên phải */}
          <div className="d-flex align-items-center gap-4">
            <span className="d-flex align-items-center gap-2">
              <img
                src="./image/icon4.png"
                alt="phone"
                width="16"
                height="16"
              />
              098765432112
            </span>
            <span className="d-flex align-items-center gap-2">
              <img
                src="./image/icon3.png"
                alt="email"
                width="16"
                height="16"
              />
              info@gmail.com
            </span>
          </div>
        </div>
      </div>

      {/* Responsive custom (để khớp Tailwind bản gốc) */}
      <style>{`
        @media (max-width: 940px) {
          section {
            padding: 40px 60px !important;
          }
        }
        @media (max-width: 584px) {
          section {
            padding: 30px 20px !important;
          }
          .border-top {
            flex-direction: column !important;
            text-align: center !important;
            gap: 10px !important;
          }
        }
      `}</style>
    </section>
  );
}
