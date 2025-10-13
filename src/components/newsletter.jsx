import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Newsletter() {
  return (
    <section
      className="d-flex align-items-center justify-content-center w-100"
      style={{
        backgroundColor: "#FFFFFF",
        height: "164px",
        padding: "0 32px",
      }}
    >
      <div
        className="container d-flex flex-column flex-md-row align-items-center justify-content-between gap-3"
        style={{ maxWidth: "1346px" }}
      >
        {/* LEFT TEXT */}
        <div className="text-center text-md-start">
          <h2
            style={{
              fontSize: "24px",
              fontWeight: 700,
              lineHeight: "30px",
              color: "rgba(1,78,114,1)",
              fontFamily: "'Noto Sans JP', sans-serif",
            }}
          >
            本日ご参加ください
          </h2>
          <p
            style={{
              fontSize: "14px",
              fontWeight: 500,
              lineHeight: "22px",
              color: "rgba(73,80,87,1)",
              marginBottom: 0,
              fontFamily: "'Noto Sans JP', sans-serif",
            }}
          >
            お得な情報や特別なオファーをメールでお届けします。
          </p>
        </div>

        {/* RIGHT FORM */}
        <form
          className="d-flex align-items-center justify-content-between border rounded-pill shadow-sm px-3"
          style={{
            width: "100%",
            maxWidth: "577px",
            height: "68px",
            borderColor: "rgba(222,226,230,1)",
            boxShadow: "0 2px 6px rgba(27,60,108,0.16)",
            gap: "10px",
          }}
        >
          <input
            type="email"
            className="form-control border-0 shadow-none flex-grow-1"
            style={{
              backgroundColor: "transparent",
              fontSize: "16px",
              fontWeight: 500,
              color: "#6C757D",
              fontFamily: "'Noto Sans JP', sans-serif",
            }}
            placeholder="メールアドレスを入力"
            required
          />
          <button
            type="submit"
            className="btn text-white"
            style={{
              backgroundColor: "#45B6EB",
              width: "80px",
              height: "40px",
              borderRadius: "9999px",
              fontWeight: 500,
              fontSize: "16px",
              fontFamily: "'Noto Sans JP', sans-serif",
              transition: "background-color 0.3s ease",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "rgba(9,128,183,1)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#45B6EB")
            }
          >
            Join
          </button>
        </form>
      </div>
    </section>
  );
}
