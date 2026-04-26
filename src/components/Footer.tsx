"use client";

import LogoMark from "./LogoMark";
import { NAV_LINKS } from "@/lib/constants";

const TEAL     = "#1A9080";
const NAVY_MID = "#0C2034";
const WHITE    = "#FFFFFF";

export default function Footer() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const pad = "clamp(1rem, 5vw, 4rem)";

  return (
    <footer style={{ background: NAVY_MID, padding: `clamp(24px,4vw,40px) ${pad}`, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1.5rem", marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <LogoMark size={36} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: WHITE }}>EW <span style={{ color: TEAL }}>Taekwondo</span></div>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", letterSpacing: 2.5, textTransform: "uppercase" }}>Excellence Centre</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {NAV_LINKS.map(l => (
              <button key={l} onClick={() => go(l.toLowerCase())}
                style={{ background: "none", border: "none", color: "rgba(255,255,255,0.35)", cursor: "pointer", fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", fontFamily: "'Roboto',sans-serif", transition: "color .2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = TEAL)}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.18)", letterSpacing: 1 }}>© 2025 EW Taekwondo Excellence Centre · All rights reserved</p>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.15)", letterSpacing: 1, fontStyle: "italic" }}>Humble But Deadly</p>
        </div>
      </div>
    </footer>
  );
}
