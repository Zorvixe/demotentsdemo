import React, { useState, useEffect } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { category, id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [activeImg, setActiveImg] = useState("");
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (location.state?.product) {
      const productData = location.state.product;

      setProduct(productData);
      setActiveImg(productData.images?.[0] || "");
      setLoading(false);

      // Demo related products (expand as needed)
      setRelatedProducts([
        {
          id: 1,
          category: "family-tents",
          name: "Family Tent",
          price: 32000,
          images: ["/family.jpg"],
          description: "Spacious tent for family outings",
          points: ["Waterproof", "Easy setup"],
        },
        {
          id: 2,
          category: "pvc-tent",
          name: "PVC Tent",
          price: 18000,
          images: ["/pvc.jpg"],
          description: "Durable PVC tent",
          points: ["Weather resistant", "Heavy duty"],
        },
        {
          id: 3,
          category: "promotional-tent",
          name: "Promotional Tent",
          price: 15000,
          images: ["/promotional.jpg"],
          description: "Perfect for branding events",
          points: ["Custom print", "Portable"],
        },
      ]);

    } else {
      console.log("Fetch product here if needed:", category, id);
      setLoading(false);
    }
  }, [location.state, category, id]);

  // 👉 Navigate to related product
  const openRelatedProduct = (item) => {
    navigate(`/product-details/${item.category}/${item.id}`, {
      state: { product: item },
    });
  };

  const handleWhatsApp = () => {
    if (product) {
      const message = `I am interested in ${product.name} (Price: ${product.price})`;
      const url = `https://wa.me/919052899000?text=${encodeURIComponent(
        message
      )}`;
      window.open(url, "_blank");
    } else {
      window.open("https://wa.me/919052899000", "_blank");
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h3>Product Not Found</h3>
        <p>Unable to load product details.</p>
        <a href="/" className="btn btn-primary">
          Go Back Home
        </a>
      </div>
    );
  }

  return (
    <div className="product-details-page container py-5">
      <div className="row g-5">

        {/* LEFT — IMAGES */}
        <div className="col-lg-6">
          <div className="product-image-box">
            <img
              src={activeImg || product.images?.[0] || "/placeholder.jpg"}
              alt={product.name}
              className="main-product-img"
            />
          </div>

          {product.images?.length > 1 && (
            <div className="thumbnail-row">
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="thumb"
                  className={`thumb-img ${
                    activeImg === img ? "active" : ""
                  }`}
                  onClick={() => setActiveImg(img)}
                />
              ))}
            </div>
          )}
        </div>

        {/* RIGHT — DETAILS */}
        <div className="col-lg-6">
          <h2 className="product-title">{product.name}</h2>

          <div className="product-price">
            <span className="current-price">{product.price}</span>
            {product.oldPrice && (
              <span className="old-price">{product.oldPrice}</span>
            )}
            {product.unit && <span> / {product.unit}</span>}
          </div>

          {product.rating && (
            <div className="product-rating">
              {"★".repeat(Math.floor(product.rating))}
              {"☆".repeat(5 - Math.floor(product.rating))}
              <span> ({product.rating})</span>
            </div>
          )}

          {product.stock_quantity !== undefined && (
            <p
              className={
                product.stock_quantity > 0 ? "in-stock" : "out-of-stock"
              }
            >
              {product.stock_quantity > 0
                ? `In stock: ${product.stock_quantity}`
                : "Out of stock"}
            </p>
          )}

          {product.sku && <p>SKU: {product.sku}</p>}

          {product.description && (
            <div className="product-description">
              <h5>Description</h5>
              <p>{product.description}</p>
            </div>
          )}

          {product.points?.length > 0 && (
            <div className="product-features">
              <h5>Key Features</h5>
              <ul>
                {product.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="product-actions mt-4">
            <button
              className="btn btn-success me-3"
              onClick={handleWhatsApp}
            >
              WhatsApp Enquiry
            </button>

            <a href="tel:+919052899000" className="btn btn-outline-primary">
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <div className="related-products mt-5">
          <h4>You may also like</h4>

          <div className="row g-3 mt-2">
            {relatedProducts.map((item) => (
              <div
                key={item.id}
                className="col-6 col-md-4 col-lg-3"
                style={{ cursor: "pointer" }}
                onClick={() => openRelatedProduct(item)}
              >
                <div className="related-card">
                  <img
                    src={item.images?.[0]}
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
