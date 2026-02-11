import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./BeachUmbrella.css";

const BeachUmbrella = () => {
    const navigate = useNavigate();

    const goToProductDetails = (tent) => {
  navigate(`/product-details/BeachUmbrella/${tent.id}`, { 
    state: { 
      product: tent
    } 
  });
};

  
  const umbrellas = [
    {
      id: 1,
      name: "Colorful Beach Umbrella",
      price: "₹ 2200/Piece",
      images: ["/b1.avif", "/b1.avif", "/b1.avif"],
    },
    {
      id: 2,
      name: "Portable Foldable Beach Umbrella",
      price: "₹ 2500/Piece",
      images: ["/b2.jpg", "/b1.avif", "/beach2c.jpg"],
    },
    {
      id: 3,
      name: "UV Protected Beach Umbrella",
      price: "₹ 2800/Piece",
      images: ["/b3.avif", "/b3.avif", "/b3.avif"],
    },
    {
      id: 4,
      name: "Tilting Beach Umbrella with Stand",
      price: "₹ 3000/Piece",
      images: ["/b4.webp", "/b4.webp", "/b4.webp"],
    },
  ];

  const [selectedUmbrella, setSelectedUmbrella] = useState(null);



  return (
    <div className="container py-5 beach-umbrella-container">
      {/* Header */}
      <div className="text-center mb-5">
        <h3 className="section-title-main">
          <span>Beach Umbrella Collection</span>
        </h3>
        <p className="section-subtext">
          Stay cool by the shore — explore our vibrant and durable beach umbrellas made for sunny days.
        </p>
      </div>

      {/* Umbrella Cards */}
      <div className="row g-4">
        {umbrellas.map((umbrella) => (
          <div key={umbrella.id} className="col-lg-3 col-md-4 col-sm-6">
            <div className="card umbrella-card border-0 shadow-sm" onClick={() => goToProductDetails(umbrella)} style={{ cursor: "pointer" }}>
              <div
                className="image-container"
                onClick={() => openModal(umbrella)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={umbrella.images[0]}
                  alt={umbrella.name}
                  className="d-block w-100"
                  style={{
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "5px",
                  }}
                />
                <span className="photo-badge">+{umbrella.images.length - 1}</span>
              </div>

              <div className="card-body text-center d-flex flex-column justify-content-between">
                <div>
                  <h6 className="umbrella-title">{umbrella.name}</h6>
                  <p className="umbrella-price">{umbrella.price}</p>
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
        id="umbrellaModal"
        tabIndex="-1"
        aria-labelledby="umbrellaModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">

            <div className="modal-header border-0">
              <h6 className="modal-title">{selectedUmbrella?.name}</h6>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body p-0">
              {selectedUmbrella && (
                <>
                  {/* Main Carousel */}
                  <div
                    id="umbrellaCarousel"
                    className="carousel slide"
                    data-bs-ride="carousel"
                  >
                    <div className="carousel-inner">
                      {selectedUmbrella.images.map((img, index) => (
                        <div
                          key={index}
                          className={`carousel-item ${
                            index === 0 ? "active" : ""
                          }`}
                        >
                          <img
                            src={img}
                            className="d-block w-100"
                            alt="Beach Umbrella"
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
                      data-bs-target="#umbrellaCarousel"
                      data-bs-slide="prev"
                    >
                      <span className="carousel-control-prev-icon"></span>
                    </button>

                    <button
                      className="carousel-control-next"
                      type="button"
                      data-bs-target="#umbrellaCarousel"
                      data-bs-slide="next"
                    >
                      <span className="carousel-control-next-icon"></span>
                    </button>
                  </div>

                  {/* Thumbnails */}
                  <div className="similar-images p-3">
                    <h6 className="mb-2 text-center">Images</h6>

                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                      {selectedUmbrella.images.map((thumb, idx) => (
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
                              document.getElementById("umbrellaCarousel");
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

export default BeachUmbrella;
