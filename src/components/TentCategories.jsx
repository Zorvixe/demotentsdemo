import React from "react";
import "./TentCategories.css";
import { useNavigate } from "react-router-dom";

const TentCategories = () => {
  const navigate = useNavigate();

  return (
    <section className="tent-section" id="tent-categories"
      data-aos="fade-up" data-aos-duration="1200" data-aos-once="true">

      <h2 className="section-title">Trending Tent Categories</h2>

      <div className="tent-layout">
        {/* LEFT SIDE LIST BOX */}
        <div className="tent-left-box" data-aos="fade-right" data-aos-duration="1200">
          <ul className="tent-left-list">
            <li onClick={() => navigate("/wedding-tents")}>Wedding Tents</li>
            <li onClick={() => navigate("/canopy-tent")}>Canopy Tents</li>
            <li onClick={() => navigate("/waterproof-tent")}>Waterproof Tents</li>
            <li onClick={() => navigate("/camping-tent")}>Camping Tents</li>
          </ul>
          <button className="view-btn" onClick={() => navigate("/categories")}>
            View All
          </button>
        </div>
        {/* RIGHT GRID */}
        <div className="tent-right-grid">
       <div className="category-image-card"
          onClick={() => navigate("/wedding-tents")}
        >
          <img
            src="/wedding.jpg"
            alt="Wedding Tent"
            className="category-card-img"
          />

          <div className="category-card-overlay">
            <h3 className="category-card-title">Wedding Tents</h3>
          </div>
        </div>


          <div className="category-image-card"
    onClick={() => navigate("/canopy-tent")}
    >
    <img
    src="/canopy.jpg"
    alt="Canopy Tent"
    className="category-card-img"
    />

    <div className="category-card-overlay">
    <h3 className="category-card-title">Canopy Tents</h3>
    </div>
    </div>

          <div className="category-image-card"
  onClick={() => navigate("/waterproof-tent")}
>
  <img
    src="/water1.jpg"
    alt="Waterproof Tent"
    className="category-card-img"
  />

  <div className="category-card-overlay">
    <h3 className="category-card-title">Waterproof Tents</h3>
  </div>
</div>

         <div
  className="category-image-card"
  onClick={() => navigate("/camping-tent")}
>
  <img
    src="/famt.jpg"
    alt="Camping Tent"
    className="category-card-img"
  />

  <div className="category-card-overlay">
    <h3 className="category-card-title">Camping Tents</h3>
  </div>
</div>

        </div>
      </div>
    </section>
  );
};

export default TentCategories;
