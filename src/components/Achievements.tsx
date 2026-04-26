"use client";

import SectionLabel from "./SectionLabel";
import { useInView, useCounter } from "@/lib/hooks";

const TEAL       = "#1A9080";
const TEAL_LIGHT = "#2BB5A4";
const BLUE       = "#1E5A9C";
const NAVY_MID   = "#0C2034";
const WHITE      = "#FFFFFF";

export default function Achievements() {
  const [achRef, achInView] = useInView(0.4);
  const nat  = useCounter(23, 1800, achInView);
  const intl = useCounter(10, 1600, achInView);
  const yrs  = useCounter(20, 1500, achInView);

  const pad = "clamp(1rem, 5vw, 4rem)";
  const sec = "clamp(60px, 10vw, 120px)";

  return (
    <section id="achievements" ref={achRef} style={{ padding: `${sec} ${pad}`, background: "#06111E", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(to right, ${BLUE}, ${TEAL}, ${TEAL_LIGHT})` }} />
      <div className="bebas" style={{ position: "absolute", right: "-3%", top: "50%", transform: "translateY(-50%)", fontSize: "clamp(100px,20vw,280px)", color: "transparent", WebkitTextStroke: `1px ${NAVY_MID}`, letterSpacing: 6, userSelect: "none", lineHeight: 1 }}>WIN</div>

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <SectionLabel text="Our Track Record" center dark />
          <h2 className="bebas" style={{ fontSize: "clamp(38px,6vw,68px)", lineHeight: .92, color: WHITE }}>PROVEN ACHIEVEMENTS</h2>
        </div>
        <div className="three-col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "clamp(1rem,3vw,2rem)", textAlign: "center" }}>
          {[
            { count: nat,  label: "National Titles",      sub: "Dominating the Malaysian circuit" },
            { count: intl, label: "International Titles", sub: "Representing Malaysia on the world stage" },
            { count: yrs,  label: "Years of Experience",  sub: "Decades of proven methodology" },
          ].map(({ count, label, sub }) => (
            <div key={label} style={{ padding: "clamp(1.5rem,4vw,2.5rem)", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16 }}>
              <div className="bebas" style={{ fontSize: "clamp(60px,9vw,114px)", color: TEAL, lineHeight: 1 }}>{count}+</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: WHITE, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8, marginTop: 4 }}>{label}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(to right, ${TEAL_LIGHT}, ${TEAL}, ${BLUE})` }} />
    </section>
  );
}
