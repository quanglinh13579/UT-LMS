import React from "react";

function FeatureCard({ icon, number, subtitle, description }) {
  return (
    <div
      className="card border-0 shadow-sm text-center p-4 mx-auto mb-4"
      style={{
        width: "calc(25% - 36px)",
        borderRadius: "20px",
        transition: "transform 0.2s ease-in-out",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
    >
      <div
        className="mx-auto mb-3 d-flex align-items-center justify-content-center"
        style={{ width: "80px", height: "80px" }}
      >
        <img
          src={icon}
          alt={subtitle}
          className="rounded-4 img-fluid"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "20px",
          }}
        />
      </div>

      <h3 className="fw-bold text-dark fs-4 mb-1">{number}</h3>
      <p className="fw-bold fs-4 mb-1">{subtitle}</p>
      <span className="text-secondary fs-6">{description}</span>
    </div>
  );
}

export default FeatureCard;
