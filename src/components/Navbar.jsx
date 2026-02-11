import React from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark navbar-custom">
      <div className="container">
        <a className="navbar-brand" onClick={() => navigate("/")}>
          <img src="/logo11.png" alt="logo" className="logo" />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item" onClick={() => navigate("/")}>
              <span className="nav-link">HOME</span>
            </li>

            <li className="nav-item" onClick={() => navigate("/about")}>
              <span className="nav-link">ABOUT US</span>
            </li>

          
            <li className="nav-item dropdown dropdown-hover">
              <span className="nav-link dropdown-toggle">TENTS</span>

              <ul className="dropdown-menu">

                <li className="dropdown-submenu">
                  <span className="dropdown-item dropdown-toggle ">Event Tents</span>
                  <ul className="dropdown-menu">
                    <li onClick={() => navigate("/wedding-tents")}><span className="dropdown-item">Wedding Tents</span></li>
                    <li onClick={() => navigate("/luxury-tent")}><span className="dropdown-item">Luxury Tents</span></li>
                    <li onClick={() => navigate("/canopy-tent")}><span className="dropdown-item">Canopy Tents</span></li>
                    <li onClick={() => navigate("/promotional-tent")}><span className="dropdown-item">Promotional Tents</span></li>
                  </ul>
                </li>

       
                <li className="dropdown-submenu">
                  <span className="dropdown-item dropdown-toggle">Camping & Outdoor</span>
                  <ul className="dropdown-menu">
                    <li onClick={() => navigate("/family-tents")}><span className="dropdown-item">Family Tents</span></li>
                    <li onClick={() => navigate("/camping-tent")}><span className="dropdown-item">Camping Tents</span></li>
                    <li onClick={() => navigate("/trekking-tent")}><span className="dropdown-item">Trekking Tents</span></li>
                  </ul>
                </li>

         
                <li className="dropdown-submenu">
                  <span className="dropdown-item dropdown-toggle">Material / Build Type</span>
                  <ul className="dropdown-menu">
                    <li onClick={() => navigate("/canvas-tents")}><span className="dropdown-item">Canvas Tents</span></li>
                    <li onClick={() => navigate("/pvc-tent")}><span className="dropdown-item">PVC Tents</span></li>
                    <li onClick={() => navigate("/waterproof-tent")}><span className="dropdown-item">Waterproof</span></li>
                    <li onClick={() => navigate("/folding-tent")}><span className="dropdown-item">Folding</span></li>
                  </ul>
                </li>

              </ul>
            </li>

           
            <li className="nav-item dropdown dropdown-hover">
              <span className="nav-link dropdown-toggle">UMBRELLAS</span>
              <ul className="dropdown-menu">
                <li onClick={() => navigate("/garden-umbrellas")}>
                  <span className="dropdown-item">Garden Umbrella</span>
                </li>
                <li onClick={() => navigate("/beach-umbrellas")}>
                  <span className="dropdown-item">Beach Umbrella</span>
                </li>
                  <li onClick={() => navigate("/advertising-umbrellas")}>
                  <span className="dropdown-item">Advertising Umbrella</span>
                </li>
              </ul>
            </li>

          
            <li className="nav-item dropdown dropdown-hover">
              <span className="nav-link dropdown-toggle">ROLLUP BANNERS</span>
              <ul className="dropdown-menu">
                <li onClick={() => navigate("/standard-rollup")}>
                  <span className="dropdown-item">Standard Rollup</span>
                </li>
                <li onClick={() => navigate("/premium-rollup")}>
                  <span className="dropdown-item">Premium Rollup</span>
                </li>
                
              </ul>
            </li>

          
            <li className="nav-item" onClick={() => navigate("/contact")}>
              <span className="nav-link">CONTACT</span>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
