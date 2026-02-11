import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./PremiumRollup.css";

const PremiumRollup = () => {
  
  const navigate = useNavigate();
  const goToProductDetails = (rollup) => {
  navigate(`/product-details/PremiumRollup/${rollup.id}`, {
    state: {
      product: rollup
    }
  });
};
  const rollups = [
    {
      id: 1,
      name: "Premium Roll Up Banner Stand",
      price: "₹ 2500/Piece",
      images: ["/p3.webp", "/p3.webp", "/p3.webp"],
    },
    {
      id: 2,
      name: "Luxury Aluminium Roll Up Banner",
      price: "₹ 2800/Piece",
      images: ["/p4.jpg", "/p4.jpg", "/p4.jpg"],
    },
    {
      id: 3,
      name: "Double-Sided Premium Roll Up Stand",
      price: "₹ 3000/Piece",
      images: ["/p5.avif", "/p4.jpg", "premium3c.jpg"],
    },
    {
      id: 4,
      name: "High-Quality Advertising Roll Up Banner",
      price: "₹ 3200/Piece",
      images: ["/p4.jpg", "premium4b.jpg", "premium4c.jpg"],
    },
  ];

  const [selectedRollup, setSelectedRollup] = useState(null);

 

  return (
    <div className="container py-5 rollup-container">
      
      {/* Header */}
      <div className="text-center mb-5">
        <h3 className="section-title-main">
          <span>Premium Roll Up Banners</span>
        </h3>
        <p className="section-subtext">
          Discover our premium-quality roll up banners — sleek, professional, and perfect for high-end brand displays.
        </p>
      </div>

      {/* Grid */}
      <div className="row g-4">
        {rollups.map((rollup) => (
          <div key={rollup.id} className="col-lg-3 col-md-4 col-sm-6">
            <div className="card rollup-card h-100 border-0 shadow-sm" onClick={() => goToProductDetails(rollup)} style={{ cursor: "pointer" }}>
              
              <div
                className="image-container"
                onClick={() => openModal(rollup)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={rollup.images[0]}
                  alt={rollup.name}
                  className="card-img-top rollup-image"
                />
                <span className="photo-badge">+{rollup.images.length - 1}</span>
              </div>

              <div className="card-body text-center d-flex flex-column justify-content-between">
                <div>
                  <h6 className="rollup-title">{rollup.name}</h6>
                  <p className="rollup-price">{rollup.price}</p>
                </div>

                <button className="btn btn-success btn-sm px-3 mt-2">
                  Contact Supplier
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>


      {/* Modal */}
      <div
        className="modal fade"
        id="premiumModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">

            <div className="modal-header border-0">
              <h6 className="modal-title">{selectedRollup?.name}</h6>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body p-0">
              {selectedRollup && (
                <>

                  {/* Main Carousel */}
                  <div
                    id="premiumCarousel"
                    className="carousel slide"
                    data-bs-ride="carousel"
                  >
                    <div className="carousel-inner">
                      {selectedRollup.images.map((img, index) => (
                        <div
                          key={index}
                          className={`carousel-item ${index === 0 ? "active" : ""}`}
                        >
                          <img
                            src={img}
                            className="d-block w-100"
                            alt="Premium Rollup Banner"
                            style={{
                              height: "490px",
                            
                              borderRadius: "6px",
                            }}
                          />
                        </div>
                      ))}
                    </div>

                    <button
                      className="carousel-control-prev"
                      type="button"
                      data-bs-target="#premiumCarousel"
                      data-bs-slide="prev"
                    >
                      <span className="carousel-control-prev-icon"></span>
                    </button>

                    <button
                      className="carousel-control-next"
                      type="button"
                      data-bs-target="#premiumCarousel"
                      data-bs-slide="next"
                    >
                      <span className="carousel-control-next-icon"></span>
                    </button>
                  </div>

                  {/* Thumbnail Strip */}
                  <div className="similar-images p-3">
                    <h6 className="text-center mb-2">Images</h6>

                    <div className="d-flex justify-content-center flex-wrap gap-3">
                      {selectedRollup.images.map((thumb, idx) => (
                        <img
                          key={idx}
                          src={thumb}
                          alt="thumbnail"
                          className="similar-thumb"
                          style={{
                            width: "120px",
                            height: "70px",
                            objectFit: "cover",
                            borderRadius: "6px",
                            cursor: "pointer",
                            border: "2px solid #d4af37",
                          }}
                          onClick={() => {
                            const carousel = document.getElementById("premiumCarousel");
                            const bsCarousel = window.bootstrap.Carousel.getInstance(carousel);
                            bsCarousel.to(idx);
                          }}
                        />
                      ))}
                    </div>
                  </div>

                </>
              )}
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default PremiumRollup;
