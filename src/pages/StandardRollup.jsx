import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StandardRollup.css";

const StandardRollup = () => {
    const navigate = useNavigate();
  const goToProductDetails = (rollup) => {
  navigate(`/product-details/StandardRollup/${rollup.id}`, {
    state: { 
      product: rollup
    }
  });
};
  const rollups = [
    {
      id: 1,
      name: "Standard Roll Up Banner Stand",
      price: "₹ 1200/Piece",
      images: ["/rollup.png", "/s3.avif", "/s3.avif"],
    },
    {
      id: 2,
      name: "Aluminium Roll Up Banner",
      price: "₹ 1500/Piece",
      images: ["/s4.avif", "/s3.avif", "/s3.avif"],
    },
    {
      id: 3,
      name: "Portable Roll Up Display Stand",
      price: "₹ 1800/Piece",
      images: ["/rollup.png", "/roll3b.jpg", "/s3.avif"],
    },
    {
      id: 4,
      name: "Advertising Roll Up Banner",
      price: "₹ 2000/Piece",
      images: ["/s3.avif", "/roll4b.jpg", "/roll4c.jpg"],
    },
  ];

  const [selectedRollup, setSelectedRollup] = useState(null);


  return (
    <div className="container py-5 rollup-container">

      {/* Header */}
      <div className="text-center mb-5">
        <h3 className="section-title-main">
          <span>Standard Roll Up Banners</span>
        </h3>
        <p className="section-subtext">
          Explore our premium range of roll-up banners — lightweight, portable, and perfect for exhibitions and promotions.
        </p>
      </div>

      {/* Rollup Cards */}
      <div className="row g-4">
        {rollups.map((rollup) => (
          <div key={rollup.id} className="col-lg-3 col-md-4 col-sm-6">
            <div className="card rollup-card border-0 shadow-sm h-100" onClick={() => goToProductDetails(rollup)} style={{ cursor: "pointer" }}>

              <div
                className="image-container"
                onClick={() => openModal(rollup)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={rollup.images[0]}
                  alt={rollup.name}
                  className="d-block w-100"
                  style={{
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "5px",
                  }}
                />
                <span className="photo-badge">+{rollup.images.length - 1}</span>
              </div>

              <div className="card-body text-center d-flex flex-column justify-content-between">
                <div>
                  <h6 className="rollup-title">{rollup.name}</h6>
                  <p className="rollup-price">{rollup.price}</p>
                </div>

                <a
                     href="https://wa.me/919052899000"
                          target="_blank"
                        className="btn btn-success btn-sm px-3 mt-2">                                   
                         Contact Supplier
                    </a>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <div
        className="modal fade"
        id="rollupModal"
        tabIndex="-1"
        aria-labelledby="rollupModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">

            <div className="modal-header border-0">
              <h6 className="modal-title">{selectedRollup?.name}</h6>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body p-0">
              {selectedRollup && (
                <>
                  {/* Main Carousel */}
                  <div
                    id="rollupCarousel"
                    className="carousel slide"
                    data-bs-ride="carousel"
                  >
                    <div className="carousel-inner">
                      {selectedRollup.images.map((img, index) => (
                        <div
                          key={index}
                          className={`carousel-item ${
                            index === 0 ? "active" : ""
                          }`}
                        >
                          <img
                            src={img}
                            className="d-block w-100"
                            alt="Rollup Banner"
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
                      data-bs-target="#rollupCarousel"
                      data-bs-slide="prev"
                    >
                      <span className="carousel-control-prev-icon"></span>
                    </button>

                    <button
                      className="carousel-control-next"
                      type="button"
                      data-bs-target="#rollupCarousel"
                      data-bs-slide="next"
                    >
                      <span className="carousel-control-next-icon"></span>
                    </button>
                  </div>

                  {/* Thumbnail Strip */}
                  <div className="similar-images p-3">
                    <h6 className="mb-2 text-center">Images</h6>

                    <div className="d-flex justify-content-center gap-3 flex-wrap">
                      {selectedRollup.images.map((thumb, idx) => (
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
                              document.getElementById("rollupCarousel");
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

export default StandardRollup;
