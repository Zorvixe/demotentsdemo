import React, { useState } from "react";

import {useNavigate, Link } from "react-router-dom";

import "./CanvasTents.css";

import {
 
  FaWhatsapp,
  FaPhone,
  
} from "react-icons/fa";
const CanvasTents = () => {
  const navigate = useNavigate();
  
  const goToProductDetails = (tent) => {
  navigate(`/product-details/CanvasTents/${tent.id}`, { 
    state: { 
      product: tent
    } 
  });
};

  const tents = [
    {
      id: 1,
      name: "Heavy Duty Canvas Tent",
      price: "₹ 450/Square Feet",
      images: ["/cd1.webp", "/cd1.webp", "/cd1.webp"],
    },
    {
      id: 2,
      name: "Waterproof Canvas Camping Tent",
      price: "₹ 480/Square Feet",
      images: ["/cd2.webp", "/cd2.webp", "/cd2.webp"],
    },
    {
      id: 3,
      name: "Military Style Canvas Tent",
      price: "₹ 500/Square Feet",
      images: ["/cd3.DtUPIgXOrmUlM_HxGf406QAAAA", "/cd3.DtUPIgXOrmUlM_HxGf406QAAAA", "/cd3.DtUPIgXOrmUlM_HxGf406QAAAA"],
    },
    {
      id: 4,
      name: "Luxury Safari Canvas Tent",
      price: "₹ 520/Square Feet",
      images: ["/cd4.avif", "/cd4.avif", "/cd4.avif"],
    },
  ];

  const [selectedTent, setSelectedTent] = useState(null);

 
  return (
    <div className="container py-5 canvas-tents-container">

      {/* Header Section */}
      <div className="text-center mb-5">
        <h3 className="section-title-main">
          <span>Canvas Tents Collection</span>
        </h3>
        <p className="section-subtext">
          Durable, weatherproof, and timeless — discover our premium canvas tents for every occasion.
        </p>
      </div>

      {/* Product Grid */}
      <div className="row g-4">
        {tents.map((tent) => (
          <div key={tent.id} className="col-lg-3 col-md-4 col-sm-6">
            <div className="card tent-card border-0 shadow-sm" data-aos="fade-up" onClick={() => goToProductDetails(tent)} style={{ cursor: "pointer" }}>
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
                {/* <div>
                  <h6 className="tent-title">{tent.name}</h6>
                  <p className="tent-price">{tent.price}</p>
                </div> */}
<div className="contact-buttons" data-aos="zoom-in">
  <button className="contactus-p">Contact us</button>
  <a
    href="https://wa.me/919010864897"
    target="_blank"
    rel="noopener noreferrer"
    className="icon-btn whatsapp"
  >
    <FaWhatsapp />
  </a>

  <a
    href="tel:+919010864897"
    className="icon-btn phone"
  >
    <FaPhone />
  </a>
</div>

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
                            alt="Canvas Tent"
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

                  {/* Thumbnails */}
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

export default CanvasTents;
