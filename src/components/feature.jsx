import React from "react";
import { features } from "../data/features";
import FeatureItem from "./featureItem";
import { useLmsContext } from "../context/LmsContext";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Feature() {
  const { query } = useLmsContext();

  const filteredFeatures = features.filter(
    (item) =>
      item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section
      style={{
        backgroundColor: "#FFFFFF",
        paddingTop: "72px",
        paddingBottom: "72px",
      }}
    >
      <div className="container">
        <div className="row gy-5">
          {filteredFeatures.length > 0 ? (
            filteredFeatures.map((item) => (
              <div
                key={item.id}
                className="col-12 col-md-6 col-lg-3 d-flex justify-content-start"
              >
                <FeatureItem {...item} />
              </div>
            ))
          ) : (
            <p className="text-center text-muted w-100">Không tìm thấy</p>
          )}
        </div>
      </div>
    </section>
  );
}
