import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import CategoriesScroller from "./components/CategoriesScroller";
import ConnectSection from "./components/ConnectSection";
import TentCategories from "./components/TentCategories";
import Footer from "./components/Footer";
import WeddingTents from "./pages/WeddingTents";
import LuxuryTents from "./pages/LuxuryTents";
import CanopyTents from "./pages/CanopyTents";
import PromotionalTents from "./pages/PromotionalTents";
import FamilyTents from "./pages/FamilyTents";
import CampingTents from "./pages/CampingTents";
import TrekkingTents from "./pages/TrekkingTents";
import CanvasTents from "./pages/CanvasTents";
import PVCTents from "./pages/PVCTents";
import WaterproofTents from "./pages/WaterproofTents";
import FoldingTents from "./pages/FoldingTents";
import GardenUmbrella from "./pages/GardenUmbrella";
import BeachUmbrella from "./pages/BeachUmbrella";
import AdvertisingUmbrella from "./pages/AdvertisingUmbrella";
import StandardRollup from "./pages/StandardRollup";
import PremiumRollup from "./pages/PremiumRollup";
import AllCategories from "./pages/AllCategories"; 
import Home from "./components/Home";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ViewAllProducts from "./components/ViewAllProducts";

function App() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  
  return (
    <>
      {!isHome && <Navbar />}
      
      <main className="main-content-wrapper">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home />
                <CategoriesScroller />
                <ConnectSection />
                <TentCategories />
              </>
            }
          />
          <Route path="/products" element={<ViewAllProducts />} />
          <Route path="/categories" element={<AllCategories />} />
          <Route path="/wedding-tents" element={<WeddingTents />} />
          <Route path="/luxury-tent" element={<LuxuryTents />} />
          <Route path="/canopy-tent" element={<CanopyTents />} />
          <Route path="/promotional-tent" element={<PromotionalTents />} />
          <Route path="/camping-tent" element={<CampingTents />} />
          <Route path="/trekking-tent" element={<TrekkingTents />} />
          <Route path="/canvas-tents" element={<CanvasTents />} />
          <Route path="/pvc-tent" element={<PVCTents />} />
          <Route path="/waterproof-tent" element={<WaterproofTents />} />
          <Route path="/folding-tent" element={<FoldingTents />} />
          <Route path="/garden-umbrellas" element={<GardenUmbrella />} />
          <Route path="/beach-umbrellas" element={<BeachUmbrella />} />
          <Route path="/advertising-umbrellas" element={<AdvertisingUmbrella />} />
          <Route path="/standard-rollup" element={<StandardRollup />} />
          <Route path="/premium-rollup" element={<PremiumRollup />} />
          <Route path="/family-tents" element={<FamilyTents />} />
          {/* FIXED: Updated route to accept id parameter */}

          <Route path="/product-details/:category/:id" element={<ProductDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <div className="social-fixed">
        <a className="whatsapp" href="https://wa.me/919052899000" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-whatsapp"></i>
        </a>
        <a className="phone" href="tel:+919052899000">
          <i className="bi bi-telephone-fill"></i>
        </a>
        <a className="instagram" href="https://instagram.com" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-instagram"></i>
        </a>
        <a className="facebook" href="https://facebook.com" target="_blank" rel="noopener noreferrer">
          <i className="bi bi-facebook"></i>
        </a>
      </div>

      <Footer />
    </>
  );
}

export default App;