import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./GardenUmbrella.css";

const GardenUmbrella = () => {
    const navigate = useNavigate();

    const goToProductDetails = (tent) => {
  navigate(`/product-details/GardenUmbrella/${tent.id}`, {
    state: {
      product: tent
    }
  });
};
  const umbrellas = [
    {
      id: 1,
      name: "Outdoor Garden Umbrella",
      price: "₹ 2500/Piece",
      images: ["/ug1.jpg", "/ug1.jpg", "/ug1.jpg"],
    },
    {
      id: 2,
      name: "Patio Garden Umbrella with Stand",
      price: "₹ 2800/Piece",
      images: ["/ug2.webp", "/ug2.webp", "/ug2.webp"],
    },
    {
      id: 3,
      name: "Round Garden Umbrella",
      price: "₹ 3000/Piece",
      images: ["/ug3.jpg", "/ug3.jpg", "/ug2.webp"],
    },
    {
      id: 4,
      name: "Luxury Garden Umbrella",
      price: "₹ 3500/Piece",
      images: ["/ug4.jpg", "/ug4.jpg", "/ug4.jpg"],
    },
  ];

  const [selectedUmbrella, setSelectedUmbrella] = useState(null);

 

  return (
    <div className="container py-5 garden-umbrella-container">
      {/* Header */}
      <div className="text-center mb-5">
        <h3 className="section-title-main">
          <span>Garden Umbrella Collection</span>
        </h3>
        <p className="section-subtext">
          Stylish, durable, and perfect for outdoor spaces — explore our elegant range of garden umbrellas.
        </p>
      </div>

      {/* Umbrella Cards */}
      <div className="row g-4">
        {umbrellas.map((item) => (
          <div key={item.id} className="col-lg-3 col-md-4 col-sm-6">
            <div className="card umbrella-card border-0 shadow-sm" onClick={() => goToProductDetails(item)} style={{ cursor: "pointer" }}>
              <div
                className="image-container"
                onClick={() => openModal(item)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="d-block w-100"
                  style={{
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "5px",
                  }}
                />
                <span className="photo-badge">+{item.images.length - 1}</span>
              </div>

              <div className="card-body text-center d-flex flex-column justify-content-between">
                <div>
                  <h6 className="umbrella-title">{item.name}</h6>
                  <p className="umbrella-price">{item.price}</p>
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
                            alt="Garden Umbrella"
                            style={{
                              height: "490px",
                            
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

                  {/* ALL IMAGES THUMBNAILS */}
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

export default GardenUmbrella;
