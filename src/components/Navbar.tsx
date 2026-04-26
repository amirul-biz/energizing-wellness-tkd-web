"use client";

import { useState, useEffect } from "react";
import LogoMark from "./LogoMark";
import { NAV_LINKS } from "@/lib/constants";

const TEAL  = "#1A9080";
const NAVY  = "#06111E";
const WHITE = "#FFFFFF";
const MUTED = "#5A7A95";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const pad = "clamp(1rem, 5vw, 4rem)";

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? "rgba(255,255,255,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid #DCE9F2" : "none",
        boxShadow: scrolled ? "0 2px 24px rgba(6,17,30,0.06)" : "none",
        transition: "all .35s", padding: `0 ${pad}`, height: 68,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => go("hero")}>
          <LogoMark size={40} />
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", lineHeight: 1.2, color: scrolled ? NAVY : WHITE }}>
              EW <span style={{ color: TEAL }}>Taekwondo</span>
            </div>
            <div style={{ fontSize: 9, fontWeight: 400, letterSpacing: 2.5, color: scrolled ? MUTED : "rgba(255,255,255,0.55)", textTransform: "uppercase" }}>
              Excellence Centre
            </div>
          </div>
        </div>

        <div className="desktop-nav" style={{ display: "flex", gap: "1.75rem", alignItems: "center" }}>
          {NAV_LINKS.map(l => (
            <button key={l} className="nav-btn" style={{ color: scrolled ? NAVY : WHITE }} onClick={() => go(l.toLowerCase())}>
              {l}
            </button>
          ))}
          <button className="btn-primary" onClick={() => go("contact")}>Join Now</button>
        </div>

        <button
          className="mob-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", color: scrolled ? NAVY : WHITE, cursor: "pointer", alignItems: "center", justifyContent: "center" }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 28 }}>{menuOpen ? "close" : "menu"}</span>
        </button>
      </nav>

      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, top: 68, background: "rgba(6,17,30,0.97)", zIndex: 999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2rem" }}>
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => go(l.toLowerCase())} className="bebas"
              style={{ background: "none", border: "none", color: WHITE, cursor: "pointer", fontSize: 40, letterSpacing: 3, fontFamily: "'Roboto',sans-serif", fontWeight: 900 }}>
              {l}
            </button>
          ))}
          <button className="btn-primary" onClick={() => go("contact")} style={{ marginTop: 8, padding: "16px 48px", fontSize: 14 }}>Join Now</button>
        </div>
      )}
    </>
  );
}
