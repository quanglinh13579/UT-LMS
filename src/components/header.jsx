import { Link } from "react-router-dom";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className="d-flex align-items-center justify-content-between w-100 border-bottom bg-[#EBF9FF] position-relative"
      style={{
        height: "88px",
        padding: "24px 72px",
      }}
    >
        <div className="d-flex align-items-center gap-4">
          <div className="d-flex align-items-center text-center" style={{ gap: "5px" }}>
            <Link
              to="/"
              className="d-inline-block rounded shadow-sm"
              style={{ boxShadow: "0 0 1px #BBE9FF" }}
            >
            <img
              src="/image/Logo.png"
              alt="Logo"
              style={{ width: "40px", height: "40px" }}
            />
          </Link>
          <div
            className="fw-bold"
            style={{
              fontSize: "24px",
              lineHeight: "30px",
              letterSpacing: "0px",
              padding: "5px",
              marginBottom: "5px",
            }}
          >
            <span>UT</span> <span>LMS</span>
          </div>
        </div>

        <div
          className={`${
            isOpen
              ? "d-flex flex-column position-absolute top-100 start-0 w-100 bg-white p-3 border-top"
              : "d-none d-md-flex"
          } align-items-center justify-content-start`}
        >
          {/* Home Button */}
          <a
            href="#"
            className="text-decoration-none fw-medium d-flex align-items-center justify-content-center text-center fw-bold"
            style={{
              width: "96px",
              height: "40px",
              borderRadius: "999px",
              backgroundColor: "#BBE9FF",
              color: "#45B6EB",
              fontSize: "16px",
            }}
          >
            ホーム
          </a>

          {/* Menu Items */}
          <ul
            className="list-unstyled d-flex flex-column flex-md-row"
            style={{
              gap: "20px",
              marginTop: "10px",
              marginLeft: "20px",
            }}
          >
            <li>
              <Link
                to="/"
                className="text-decoration-none fw-medium "
                style={{
                  color: "#343A40",
                  fontSize: "16px",
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "rgba(69,182,235,1)")}
                onMouseOut={(e) => (e.currentTarget.style.color = "#343A40")}
              >
                コース検索
              </Link>
            </li>
            <li>
              <Link
                to="/courses"
                className="text-decoration-none fw-medium"
                style={{
                  color: "#343A40",
                  fontSize: "16px",
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "rgba(69,182,235,1)")}
                onMouseOut={(e) => (e.currentTarget.style.color = "#343A40")}
              >
                講師検索
              </Link>
            </li>
            <li>
              <a
                href="#"
                className="text-decoration-none fw-medium"
                style={{
                  color: "#343A40",
                  fontSize: "16px",
                }}
                onMouseOver={(e) => (e.currentTarget.style.color = "rgba(69,182,235,1)")}
                onMouseOut={(e) => (e.currentTarget.style.color = "#343A40")}
              >
                フォーラム
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="d-flex align-items-center" style={{ gap: "24px" }}>

        <div className="d-flex align-items-center" style={{ gap: "24px" }}>
          <a
            href="#"
            className="d-flex align-items-center justify-content-center text-decoration-none"
          style={{
  width: "120px",
  height: "40px",
  borderRadius: "24px",
  border: "1px solid #DEE2E6",
  color: "#495057",
  fontSize: "16px",
  backgroundColor: "#FFFFFF", 
  boxShadow: "#A58D8D29",
            }}
          >
            ログイン
          </a>

          <a
            href="#"
            className="d-flex align-items-center justify-content-center text-decoration-none text-white"
            style={{
              width: "120px",
              height: "40px",
              borderRadius: "24px",
              backgroundColor: "#45B6EB",
              fontSize: "16px",
              boxShadow: "#1B3C6C24",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "rgba(9,128,183,1)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#45B6EB")
            }
          >
            登録
          </a>
        </div>

        {/* Hamburger Menu */}
        <div
          className="d-flex flex-column justify-content-between d-md-none"
          style={{
            width: "24px",
            height: "18px",
            cursor: "pointer",
            marginLeft: "8px",
          }}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span
            className="d-block bg-dark rounded"
            style={{
              height: "3px",
              width: "100%",
              transition: "all 0.3s ease",
              transform: isOpen ? "rotate(45deg) translateY(7px)" : "none",
            }}
          ></span>
          <span
            className="d-block bg-dark rounded"
            style={{
              height: "3px",
              width: "100%",
              opacity: isOpen ? 0 : 1,
              transition: "all 0.3s ease",
            }}
          ></span>
          <span
            className="d-block bg-dark rounded"
            style={{
              height: "3px",
              width: "100%",
              transition: "all 0.3s ease",
              transform: isOpen ? "rotate(-45deg) translateY(-7px)" : "none",
            }}
          ></span>
        </div>
      </div>

      <style>{`
      @media screen and (max-width: 705px) {
 .header {
  &-menu {
    display: none;
    flex-direction: column;
    position: relative;
    top: 60px;
    left: 0;
    width: 100%;
    background: white;
    padding: 20px;
    &.is-open {
      display: flex;
    }
    &-item {
      flex-direction: column;
      gap: 12px;
    }
  }
  &-hamburger {
    display: flex;
    .button {
      font-size: 10px;
      width: 90px;
      height: 30px;
  }
 }
}
      `}</style>
    </header>
  );
}

export default Header;
