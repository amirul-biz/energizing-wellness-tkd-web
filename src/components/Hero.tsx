"use client";

import { Spotlight } from "./ui/spotlight";

const TEAL  = "#1A9080";
const BLUE  = "#1E5A9C";
const WHITE = "#FFFFFF";
const NAVY  = "#06111E";

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Hero() {
  const pad = "clamp(1rem, 5vw, 4rem)";
  const sec = "clamp(60px, 10vw, 120px)";

  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", padding: `0 ${pad}`, background: NAVY }}>
      {/* Aceternity Spotlight */}
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#2BB5A4" />
      <Spotlight className="top-10 left-full" fill="#1E5A9C" />

      {/* Background image */}
      <img
        src="https://xdqkwfljwqlpsjqiaxfs.supabase.co/storage/v1/object/public/bucket/background%20image.jpg"
        alt=""
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", zIndex: 0 }}
      />
      <div style={{ position: "absolute", inset: 0, background: "rgba(6,17,30,0.72)", zIndex: 1 }} />
      <div style={{ position: "absolute", top: 0, right: 0, width: "44%", height: "100%", background: "rgba(12,32,52,0.75)", clipPath: "polygon(14% 0,100% 0,100% 100%,0% 100%)", zIndex: 2 }} />
      <div style={{ position: "absolute", bottom: "-10%", left: "-5%", width: "50%", height: "70%", background: `radial-gradient(ellipse, ${TEAL}22 0%, transparent 70%)`, pointerEvents: "none", zIndex: 2 }} />
      <div style={{ position: "absolute", top: "10%", right: "5%", width: "40%", height: "60%", background: `radial-gradient(ellipse, ${BLUE}18 0%, transparent 70%)`, pointerEvents: "none", zIndex: 2 }} />
      <div className="bebas" style={{ position: "absolute", right: "-2%", top: "50%", transform: "translateY(-50%)", fontSize: "clamp(100px,19vw,270px)", color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.06)", letterSpacing: 6, userSelect: "none", zIndex: 3, lineHeight: 1 }}>TKD</div>
      <div style={{ position: "absolute", left: "49%", top: "10%", width: 1, height: "80%", background: `linear-gradient(to bottom, transparent, ${TEAL}55, transparent)`, zIndex: 3 }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", width: "100%", paddingTop: 68, position: "relative", zIndex: 3 }}>
        <div className="lbl-anim" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
          <div style={{ width: 36, height: 2, background: TEAL }} />
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 4, color: TEAL, textTransform: "uppercase" }}>Kuala Lumpur · Est. 2004</span>
        </div>
        <h1 className="bebas h1-anim" style={{ fontSize: "clamp(60px,11vw,145px)", lineHeight: .88, letterSpacing: 3, marginBottom: 28, color: WHITE }}>
          HUMBLE<br />
          <span style={{ color: "transparent", WebkitTextStroke: `2px ${TEAL}` }}>BUT</span><br />
          DEADLY
        </h1>
        <p className="sub-anim" style={{ fontSize: "clamp(14px,1.5vw,16px)", fontWeight: 300, color: "rgba(255,255,255,0.55)", maxWidth: 420, lineHeight: 1.85, marginBottom: 44 }}>
          Over 20 years forging champions. Nationally recognized. Internationally proven. Your journey to the podium starts here.
        </p>
        <div className="cta-anim" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => go("contact")}>Start Training</button>
          <button className="btn-outline" onClick={() => go("services")}>Explore Classes</button>
        </div>
        <div style={{ marginTop: 68, display: "flex", gap: "3rem", flexWrap: "wrap" }}>
          {([["23","National Titles"],["10","International Titles"],["20+","Years Active"]] as [string,string][]).map(([n, l]) => (
            <div key={l} style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span className="bebas" style={{ fontSize: 38, color: TEAL }}>{n}</span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: 1, textTransform: "uppercase" }}>{l}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, zIndex: 3 }}>
        <span style={{ fontSize: 9, letterSpacing: 4, color: "rgba(255,255,255,0.2)", textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: 1, height: 36, background: `linear-gradient(to bottom, ${TEAL}88, transparent)` }} />
      </div>
    </section>
  );
}
