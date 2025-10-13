import React from "react";

export default function FeatureItem({ icon, number, subtitle, description, bgColor }) {
  return (
    <div className="d-flex flex-column align-items-start text-start px-3 w-100">
      {/* Icon */}
      <div
        className="d-flex align-items-center justify-content-center mb-3"
        style={{
          width: "100px",
          height: "100px",
          borderRadius: "20px",
          backgroundColor: bgColor || "#E9FFF0",
        }}
      >
        <img
          src={icon}
          alt={subtitle}
          style={{ width: "60px", height: "60px", objectFit: "contain" }}
        />
      </div>

      {/* Number */}
      <h3
        className="fw-bold mb-2"
        style={{
          fontSize: "28px",
          color: "#111827",
          lineHeight: 1.2,
        }}
      >
        {number}
      </h3>

      {/* Subtitle */}
      <h4
        className="fw-bold mb-3"
        style={{
          fontSize: "20px",
          color: "#111827",
          lineHeight: 1.4,
          fontFamily: "'Noto Sans JP', sans-serif",
        }}
      >
        {subtitle}
      </h4>

      {/* Description */}
      <p
        className="text-muted mb-0"
        style={{
          fontSize: "14px",
          lineHeight: "1.7",
          maxWidth: "260px",
        }}
      >
        {description}
      </p>
    </div>
  );
}
