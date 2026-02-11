import React, { useEffect, useMemo, useRef } from "react";
import { useLocation } from "react-router-dom";
import "./AllCategories.css";

const CATEGORY_SECTIONS = [
  {
    name: "Canvas Tent",
    id: "canvas-tent",
    items: ["Safari Canvas", "Heavy Duty Canvas", "Event Canvas"],
    img: "/canvas.jpg",
  },
  {
    name: "Family Tent",
    id: "family-tent",
    items: ["4 Person", "6 Person", "8+ Person"],
    img: "/family.jpg",
  },
  {
    name: "PVC Tent",
    id: "pvc-tent",
    items: ["PVC Waterproof", "PVC Industrial", "PVC Clear View"],
    img: "/pvc.jpg",
  },
  {
    name: "Promotional Tent",
    id: "promotional-tent",
    items: ["Printed Canopies", "Kiosk Tents", "Brand Activations"],
    img: "/promotional.jpg",
  },
  {
    name: "Folding Tent",
    id: "folding-tent",
    items: ["Instant Setup", "Pop-up Gazebo", "Compact"],
    img: "/folding.jpg",
  },
  {
    name: "Display Tents",
    id: "display-tents",
    items: ["Exhibition", "Stall Tents", "Demo Booth"],
    img: "/display.avif",
  },
  {
    name: "Camping Tent",
    id: "camping-tent",
    items: ["Backpacking", "Dome", "Trekking"],
    img: "/camping.jpg",
  },
  {
    name: "Luxury Tent",
    id: "luxury-tent",
    items: ["Glamping", "Resort Tents", "Royal Suites"],
    img: "/luxury.jpg",
  },
];

export default function AllCategories() {
  const location = useLocation();
  const query = useMemo(() => new URLSearchParams(location.search), [location]);
  const selected = query.get("selected");

  const refs = useRef({});
  CATEGORY_SECTIONS.forEach((s) => {
    if (!refs.current[s.id]) refs.current[s.id] = React.createRef();
  });

  useEffect(() => {
    if (!selected) return;
    const match = CATEGORY_SECTIONS.find(
      (c) => c.name.toLowerCase() === selected.toLowerCase()
    );
    if (match && refs.current[match.id]?.current) {
      refs.current[match.id].current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [selected]);

  const scrollTo = (id) => {
    refs.current[id]?.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="allcats-page">
      <header className="allcats-header">
        <h1 className="allcats-title">All Categories</h1>
        <p className="allcats-sub">Browse every tent type in one place.</p>
      </header>

      <div className="allcats-body">
        
        <aside className="allcats-sidebar">
          <h3 className="side-title">Categories</h3>
          <ul className="side-list">
            {CATEGORY_SECTIONS.map((c) => (
              <li key={c.id}>
                <button onClick={() => scrollTo(c.id)} aria-label={c.name}>
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        {/* RIGHT CONTENT */}
        <main className="allcats-content">
          {CATEGORY_SECTIONS.map((c) => (
            <section className="cat-section" id={c.id} key={c.id} ref={refs.current[c.id]}>
              <div className="cat-card">
                <img src={c.img} alt={c.name} />
                <div className="cat-info">
                  <h2>{c.name}</h2>
                  {c.items.map((it, i) => (
                    <p key={i}>{it}</p>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
