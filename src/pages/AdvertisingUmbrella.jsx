import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./AdvertisingUmbrella.css";

const AdvertisingUmbrella = () => {
  const navigate = useNavigate();

  const umbrellas = [
    {
      id: 1,
      name: "Promotional Advertising Umbrella",
      price: "₹ 1500/Piece",
      images: ["/ad1.jpg", "/ad1.jpg", "/adumbrella1c.jpg"],
    },
    {
      id: 2,
      name: "Printed Advertising Umbrella",
      price: "₹ 1800/Piece",
      images: ["/ad2.jpg", "/adumbrella2b.jpg", "/adumbrella2c.jpg"],
    },
    {
      id: 3,
      name: "Outdoor Promotional Umbrella",
      price: "₹ 2000/Piece",
      images: ["/ad1.jpg", "/ad1.jpg", "/adumbrella3c.jpg"],
    },
    {
      id: 4,
      name: "Brand Printed Advertising Umbrella",
      price: "₹ 2200/Piece",
      images: ["/ad2.jpg", "/adumbrella4b.jpg", "/adumbrella4c.jpg"],
    },
  ];

  const [selectedUmbrella, setSelectedUmbrella] = useState(null);

 

  const goToProductDetails = (tent) => {
  navigate(`/product-details/AdvertisingUmbrella/${tent.id}`, { 
    state: { 
      product: tent
    } 
  });
};

  return (
    <div className="container py-5 advertising-umbrella-container">
      {/* Header */}
      <div className="text-center mb-5">
        <h3 className="section-title-main">
          <span>Advertising Umbrella Collection</span>
        </h3>
        <p className="section-subtext">
          Promote your brand in style — explore our premium range of custom printed advertising umbrellas.
        </p>
      </div>

      {/* Umbrella Cards */}
      <div className="row g-4">
        {umbrellas.map((umb) => (
          <div key={umb.id} className="col-lg-3 col-md-4 col-sm-6">
            <div className="card umbrella-card border-0 shadow-sm" onClick={() => goToProductDetails(umb)} style={{ cursor: "pointer" }}>
              
              <div
                className="image-container"
                onClick={() => openModal(umb)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={umb.images[0]}
                  alt={umb.name}
                  className="d-block w-100"
                  style={{
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "5px",
                  }}
                />
                <span className="photo-badge">+{umb.images.length - 1}</span>
              </div>

              <div className="card-body text-center d-flex flex-column justify-content-between">
                <div>
                  <h6 className="umbrella-title">{umb.name}</h6>
                  <p className="umbrella-price">{umb.price}</p>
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
                            alt="Advertising Umbrella"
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

                  {/* Thumbnail Strip */}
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

export default AdvertisingUmbrella;
