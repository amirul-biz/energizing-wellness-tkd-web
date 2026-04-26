"use client";

import { useState } from "react";
import SectionLabel from "./SectionLabel";
import WaIcon from "./WaIcon";
import { TRAINERS } from "@/lib/constants";

const TEAL      = "#1A9080";
const BLUE      = "#1E5A9C";
const NAVY      = "#06111E";
const MUTED     = "#5A7A95";
const WHITE     = "#FFFFFF";
const OFF_WHITE = "#F4F8FB";
const BORDER    = "#DCE9F2";

export default function Trainers() {
  const [hovTrn, setHovTrn] = useState<number | null>(null);

  const pad = "clamp(1rem, 5vw, 4rem)";
  const sec = "clamp(60px, 10vw, 120px)";

  return (
    <section id="trainers" style={{ padding: `${sec} ${pad}`, background: OFF_WHITE }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ marginBottom: 52 }}>
          <SectionLabel text="The Team" />
          <h2 className="bebas" style={{ fontSize: "clamp(38px,6vw,76px)", lineHeight: .92, color: NAVY }}>MEET YOUR <span style={{ color: TEAL }}>COACHES</span></h2>
        </div>
        <div className="three-col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.5rem" }}>
          {TRAINERS.map(({ name, dan, specialization, achievements, initials, wa }, i) => (
            <div key={name} className="trainer-card"
              onMouseEnter={() => setHovTrn(i)}
              onMouseLeave={() => setHovTrn(null)}
              style={{ background: WHITE, border: `1px solid ${hovTrn === i ? TEAL : BORDER}`, padding: "clamp(1.5rem,3vw,2.5rem)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 28 }}>
                <div style={{ width: 68, height: 68, background: `linear-gradient(135deg, ${TEAL}, ${BLUE})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, borderRadius: 12 }}>
                  <span className="bebas" style={{ fontSize: 26, color: WHITE, letterSpacing: 1 }}>{initials}</span>
                </div>
                <div>
                  <h3 className="bebas" style={{ fontSize: 30, letterSpacing: 1, lineHeight: 1, color: NAVY }}>{name}</h3>
                  <div style={{ display: "inline-block", background: hovTrn === i ? TEAL : BLUE, padding: "3px 10px", marginTop: 6, borderRadius: 4, transition: "background .3s" }}>
                    <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, color: WHITE, textTransform: "uppercase" }}>{dan} Black Belt</span>
                  </div>
                </div>
              </div>
              <div style={{ marginBottom: 20, paddingBottom: 20, borderBottom: `1px solid ${BORDER}` }}>
                <span style={{ fontSize: 10, color: MUTED, letterSpacing: 2, textTransform: "uppercase" }}>Specialization</span>
                <p style={{ fontSize: 14, color: NAVY, marginTop: 6, fontWeight: 600 }}>{specialization}</p>
              </div>
              <div style={{ marginBottom: 24 }}>
                <span style={{ fontSize: 10, color: MUTED, letterSpacing: 2, textTransform: "uppercase" }}>Achievements</span>
                <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                  {achievements.map(a => (
                    <div key={a} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 5, height: 5, background: TEAL, flexShrink: 0, borderRadius: "50%" }} />
                      <span style={{ fontSize: 13, color: MUTED }}>{a}</span>
                    </div>
                  ))}
                </div>
              </div>
              <a
                href={`https://wa.me/${wa}?text=Hi%20Coach%20${name}!%20I%27m%20interested%20in%20joining%20EW%20Taekwondo.`}
                target="_blank" rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 16px", background: "#f0faf7", border: `1px solid ${TEAL}33`, borderRadius: 8, textDecoration: "none", color: TEAL, fontWeight: 600, fontSize: 13, transition: "background .2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#d8f5ee")}
                onMouseLeave={e => (e.currentTarget.style.background = "#f0faf7")}
              >
                <WaIcon />
                Chat with {name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
