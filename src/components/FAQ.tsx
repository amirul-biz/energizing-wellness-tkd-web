"use client";

import { useState } from "react";
import SectionLabel from "./SectionLabel";
import WaIcon from "./WaIcon";
import { FAQS } from "@/lib/constants";

const TEAL  = "#1A9080";
const NAVY  = "#06111E";
const MUTED = "#5A7A95";
const WHITE = "#FFFFFF";

export default function FAQ() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const pad = "clamp(1rem, 5vw, 4rem)";
  const sec = "clamp(60px, 10vw, 120px)";

  return (
    <section id="faq" style={{ padding: `${sec} ${pad}`, background: WHITE }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="faq-grid" style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "clamp(2rem,6vw,6rem)", alignItems: "start" }}>
          {/* Left sticky heading */}
          <div style={{ position: "sticky", top: 88 }}>
            <SectionLabel text="FAQ" />
            <h2 className="bebas" style={{ fontSize: "clamp(38px,5vw,64px)", lineHeight: .92, color: NAVY, marginBottom: 20 }}>
              FREQUENTLY ASKED<br /><span style={{ color: TEAL }}>QUESTIONS</span>
            </h2>
            <p style={{ color: MUTED, fontSize: 14, lineHeight: 1.8, marginBottom: 28 }}>
              Can&apos;t find your answer? Reach out to us directly via WhatsApp and we&apos;ll get back to you right away.
            </p>
            <a
              href="https://wa.me/60123456789?text=Hi%20EW%20Taekwondo!%20I%20have%20a%20question."
              target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#1ebe5d", color: WHITE, textDecoration: "none", padding: "12px 24px", fontFamily: "'Roboto',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", borderRadius: 8, transition: "opacity .2s" }}
              onMouseEnter={e => (e.currentTarget.style.opacity = ".85")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
            >
              <WaIcon /> Ask Us Anything
            </a>
          </div>

          {/* Right accordion */}
          <div>
            {FAQS.map(({ q, a }, i) => (
              <div key={i} className="faq-item">
                <button className="faq-btn" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{q}</span>
                  <span className={`material-symbols-outlined faq-chevron${openFaq === i ? " open" : ""}`}>expand_more</span>
                </button>
                {openFaq === i && <div className="faq-body">{a}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
