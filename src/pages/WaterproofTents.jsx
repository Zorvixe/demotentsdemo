import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./WaterproofTents.css";

const WaterproofTents = () => {
  const navigate = useNavigate();

  const goToProductDetails = (tent) => {
    navigate(`/product-details/WaterproofTents/${tent.id}`, {
      state: {
        product: tent
      }
    });
  };
  const tents = [
    {
      id: 1,
      name: "Heavy Duty Waterproof Tent",
      price: "₹ 480/Square Feet",
      images: ["/w1.webp", "/w1.webp", "/w1.webp"],
    },
    {
      id: 2,
      name: "Rain Resistant Camping Tent",
      price: "₹ 500/Square Feet",
      images: ["/water1.jpg", "/water1.jpg", "/water1.jpg"],
    },
    {
      id: 3,
      name: "All-Weather Waterproof Tent",
      price: "₹ 520/Square Feet",
      images: ["/water3.jpg", "/water3.jpg", "/water3.jpg"],
    },
    {
      id: 4,
      name: "Outdoor Waterproof Event Tent",
      price: "₹ 550/Square Feet",
      images: ["/water2.jpg", "/water2.jpg", "/water2.jpg"],
    },
  ];

  const [selectedTent, setSelectedTent] = useState(null);

 
  return (
    <div className="container py-5 waterproof-tents-container">

      {/* Header */}
      <div className="text-center mb-5">
        <h3 className="section-title-main">
          <span>Waterproof Tents Collection</span>
        </h3>
        <p className="section-subtext">
          Designed to withstand every storm — explore our range of waterproof tents for reliable outdoor shelter.
        </p>
      </div>

      {/* Product Grid */}
      <div className="row g-4">
        {tents.map((tent) => (
          <div key={tent.id} className="col-lg-3 col-md-4 col-sm-6">
            <div className="card tent-card border-0 shadow-sm" onClick={() => goToProductDetails(tent)} style={{ cursor: "pointer" }}>
              <div
                className="image-container"
                onClick={() => openModal(tent)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={tent.images[0]}
                  alt={tent.name}
                  className="d-block w-100"
                  style={{
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "5px",
                  }}
                />
                <span className="photo-badge">+{tent.images.length - 1}</span>
              </div>

              <div className="card-body text-center d-flex flex-column justify-content-between">
                <div>
                  <h6 className="tent-title">{tent.name}</h6>
                  <p className="tent-price">{tent.price}</p>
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
        id="imageModal"
        tabIndex="-1"
        aria-labelledby="imageModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">

            <div className="modal-header border-0">
              <h6 className="modal-title">{selectedTent?.name}</h6>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body p-0">
              {selectedTent && (
                <>
                  {/* Main Carousel */}
                  <div
                    id="tentCarousel"
                    className="carousel slide"
                    data-bs-ride="carousel"
                  >
                    <div className="carousel-inner">
                      {selectedTent.images.map((img, index) => (
                        <div
                          key={index}
                          className={`carousel-item ${
                            index === 0 ? "active" : ""
                          }`}
                        >
                          <img
                            src={img}
                            className="d-block w-100"
                            alt="Waterproof Tent"
                            style={{
                              height: "490px",
                              objectFit: "cover",
                              borderRadius: "5px",
                            }}
                          />
                        </div>
                      ))}
                    </div>

                    <button
                      className="carousel-control-prev"
                      type="button"
                      data-bs-target="#tentCarousel"
                      data-bs-slide="prev"
                    >
                      <span className="carousel-control-prev-icon"></span>
                    </button>

                    <button
                      className="carousel-control-next"
                      type="button"
                      data-bs-target="#tentCarousel"
                      data-bs-slide="next"
                    >
                      <span className="carousel-control-next-icon"></span>
                    </button>
                  </div>

                  {/* Thumbnail Images */}
                  <div className="similar-images p-3">
                    <h6 className="mb-2 text-center">Images</h6>

                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                      {selectedTent.images.map((thumb, idx) => (
                        <img
                          key={idx}
                          src={thumb}
                          alt="Thumbnail"
                          className="similar-thumb"
                          style={{
                            width: "120px",
                            height: "70px",
                            objectFit: "cover",
                            borderRadius: "5px",
                            cursor: "pointer",
                            border: "2.2px solid #b1b7f7ff",
                          }}
                          onClick={() => {
                            const carousel =
                              document.getElementById("tentCarousel");
                            const bsCarousel =
                              window.bootstrap.Carousel.getInstance(carousel);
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

export default WaterproofTents;
