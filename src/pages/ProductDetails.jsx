import React, { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { category, id } = useParams();
  const location = useLocation();
  const [product, setProduct] = useState(null);
  const [activeImg, setActiveImg] = useState("");
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if product data is passed via location state
    if (location.state?.product) {
      const productData = location.state.product;
      setProduct(productData);
      setActiveImg(productData.images?.[0] || "");
      setLoading(false);
      
      // Set related products (you can customize this logic)
      setRelatedProducts([
        {
          id: 1,
          name: "Family Tent",
          price: 32000,
          image: "/family.jpg",
          category: "family-tents"
        },
        {
          id: 2,
          name: "PVC Tent",
          price: 18000,
          image: "/pvc.jpg",
          category: "pvc-tent"
        },
        {
          id: 3,
          name: "Promotional Tent",
          price: 15000,
          image: "/promotional.jpg",
          category: "promotional-tent"
        },
      ]);
    } else {
      // If no state, you could fetch product by category and id
      console.log("Fetching product:", category, id);
      // You can add an API call here if needed
      setLoading(false);
    }
  }, [location.state, category, id]);

  const handleWhatsApp = () => {
    if (product) {
      const message = `I am interested in ${product.name} (Price: ${product.price})`;
      const whatsappUrl = `https://wa.me/919052899000?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    } else {
      window.open('https://wa.me/919052899000', '_blank');
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h3>Product Not Found</h3>
        <p>Unable to load product details.</p>
        <a href="/" className="btn btn-primary">Go Back Home</a>
      </div>
    );
  }

  return (
    <div className="product-details-page container py-5">
      <div className="row g-5">
        {/* LEFT SIDE - IMAGES */}
        <div className="col-lg-6">
          <div className="product-image-box">
            <img
              src={activeImg || product.images?.[0] || "/placeholder.jpg"}
              alt={product.name}
              className="main-product-img"
            />
          </div>

          {product.images && product.images.length > 1 && (
            <div className="thumbnail-row">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  className={`thumb-img ${activeImg === img ? "active" : ""}`}
                  onClick={() => setActiveImg(img)}
                  alt="thumb"
                />
              ))}
            </div>
          )}
        </div>

        {/* RIGHT SIDE - DETAILS */}
        <div className="col-lg-6">
          <h2 className="product-title">{product.name}</h2>
          
          <div className="product-price">
            <span className="current-price">₹{product.price}</span>
            {product.oldPrice && (
              <span className="old-price">₹{product.oldPrice}</span>
            )}
            {product.unit && (
              <span className="unit"> / {product.unit}</span>
            )}
          </div>

          {product.rating && (
            <div className="product-rating mb-3">
              <span className="stars">
                {"★".repeat(Math.floor(product.rating))}
                {"☆".repeat(5 - Math.floor(product.rating))}
              </span>
              <span className="rating-text">({product.rating})</span>
            </div>
          )}

          {product.stock_quantity !== undefined && (
            <p className={`product-stock ${product.stock_quantity > 0 ? "in-stock" : "out-of-stock"}`}>
              {product.stock_quantity > 0 
                ? `In stock: ${product.stock_quantity}` 
                : "Out of stock"}
            </p>
          )}

          {product.sku && (
            <p className="product-sku-detail">SKU: {product.sku}</p>
          )}

          {product.description && (
            <div className="product-description">
              <h5>Description</h5>
              <p>{product.description}</p>
            </div>
          )}

          {product.points && product.points.length > 0 && (
            <div className="product-features">
              <h5>Key Features</h5>
              <ul>
                {product.points.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="product-actions mt-4">
            <button 
              className="btn btn-success me-3"
              onClick={handleWhatsApp}
            >
              <i className="bi bi-whatsapp me-2"></i> WhatsApp Enquiry
            </button>
            <a 
              href="tel:+919052899000" 
              className="btn btn-outline-primary"
            >
              <i className="bi bi-telephone me-2"></i> Call Now
            </a>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <div className="related-products mt-5">
          <h4 className="mb-4">You may also like</h4>
          <div className="row g-3">
            {relatedProducts.map((item) => (
              <div key={item.id} className="col-6 col-md-4 col-lg-3">
                <div className="related-card">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="related-img"
                  />
                  <p className="related-title">{item.name}</p>
                  <p className="related-price">
                    ₹ {item.price.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;