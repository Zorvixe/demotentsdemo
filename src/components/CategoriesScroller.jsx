import React from "react";
import "./CategoriesScroller.css";
import { useNavigate } from "react-router-dom";

const categories = [
  { img: "/canvas.jpg", title: "Canvas Tent", path: "canvas-tents" },
  { img: "/family.jpg", title: "Family Tent", path: "family-tents" },
  { img: "/pvc.jpg", title: "PVC Tent", path: "pvc-tent" },
  { img: "/promotional.jpg", title: "Promotional Tent", path: "promotional-tent" },
  { img: "/advertise.jpg", title: "Advertising Umbrellas", path: "advertising-umbrellas" },
  { img: "/rollup.png", title: "Roll-Up Banner", path: "standard-rollup" },
  { img: "/folding.jpg", title: "Folding Tent", path: "folding-tent" },
  { img: "/display.avif", title: "Display Tent", path: "promotional-tent" },
  // { img: "/camping.jpg", title: "Camping Tent", path: "camping-tent" },
  // { img: "/luxury.jpg", title: "Luxury Tent", path: "luxury-tent" },
  // { img: "/beach.jpg", title: "Beach Umbrellas", path: "beach-umbrellas" },
  // { img: "/wedding.jpg", title: "Wedding Tent", path: "wedding-tents" },
];

const CategoriesScroller = () => {
  
  const navigate = useNavigate();

  return (
    <section className="popular-products-section py-5">
      <div className="container-fluid px-4">

          <div className="title-viewall">
  <h2 className="title">POPULAR CATEGORIES</h2>
  <button className="view-all-btn" onClick={() => navigate("/products")}>VIEW ALL</button>
</div>

        <div className="row g-4 justify-content-center">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="col-6 col-sm-6 col-md-4 col-lg-3 d-flex"
              onClick={() => navigate(cat.path)}
              style={{ cursor: "pointer" }}
            >
              <div className="product-card p-3 w-100">
                <h4 className="product-name">{cat.title}</h4>

                <div className="product-img-wrapper">
                  <img
                    src={cat.img}
                    className="product-img"
                    alt={cat.title}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

      

      </div>
    </section>
  );
};

export default CategoriesScroller;
