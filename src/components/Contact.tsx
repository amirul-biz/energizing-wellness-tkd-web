"use client";

import SectionLabel from "./SectionLabel";
import WaIcon from "./WaIcon";

const TEAL       = "#1A9080";
const TEAL_LIGHT = "#2BB5A4";
const BLUE       = "#1E5A9C";
const NAVY       = "#06111E";
const WHITE      = "#FFFFFF";

export default function Contact() {
  const pad = "clamp(1rem, 5vw, 4rem)";
  const sec = "clamp(60px, 10vw, 120px)";

  return (
    <section id="contact" style={{ padding: `${sec} ${pad}`, background: NAVY, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 30% 50%, ${TEAL}18 0%, transparent 65%)` }} />
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 70% 50%, ${BLUE}12 0%, transparent 60%)` }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(to right, ${BLUE}, ${TEAL}, ${TEAL_LIGHT})` }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(2rem,6vw,5rem)", alignItems: "center" }}>
          {/* Left CTA */}
          <div>
            <SectionLabel text="Get In Touch" dark />
            <h2 className="bebas" style={{ fontSize: "clamp(40px,6vw,80px)", lineHeight: .9, marginBottom: 22, color: WHITE }}>
              READY TO BEGIN<br />YOUR <span style={{ color: TEAL }}>JOURNEY?</span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 15, lineHeight: 1.85, marginBottom: 36 }}>
              Questions about classes, fees, or schedules? Reach out via WhatsApp and we&apos;ll get back to you promptly.
            </p>
            <a
              href="https://wa.me/60123456789?text=Hi%20EW%20Taekwondo!%20I'm%20interested%20in%20joining%20your%20classes."
              target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "#1ebe5d", color: WHITE, textDecoration: "none", padding: "16px 36px", fontFamily: "'Roboto',sans-serif", fontWeight: 700, fontSize: 13, letterSpacing: 2.5, textTransform: "uppercase", borderRadius: 8, transition: "opacity .2s, transform .15s", marginBottom: 40 }}
              onMouseEnter={e => { e.currentTarget.style.opacity = ".85"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <WaIcon /> Enquire on WhatsApp
            </a>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {([
                ["location_on", "Kuala Lumpur, Malaysia"],
                ["schedule",    "Mon – Fri: 5pm – 9pm  |  Sat – Sun: 9am – 1pm"],
                ["call",        "+60 12-345 6789"],
                ["email",       "info@ewtaekwondo.com"],
              ] as [string, string][]).map(([icon, text]) => (
                <div key={icon} style={{ display: "flex", alignItems: "center", gap: 12, color: "rgba(255,255,255,0.55)", fontSize: 14 }}>
                  <span className="material-symbols-outlined" style={{ fontSize: 18, color: TEAL, flexShrink: 0 }}>{icon}</span>
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Right map */}
          <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", height: "clamp(300px,40vw,460px)" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127483.16636830073!2d101.61307955!3d3.14768005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc49c701efeae7%3A0xf4d98e5b2f1c287d!2sKuala%20Lumpur%2C%20Federal%20Territory%20of%20Kuala%20Lumpur!5e0!3m2!1sen!2smy!4v1700000000000!5m2!1sen!2smy"
              style={{ width: "100%", height: "100%", border: 0 }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              title="EW Taekwondo Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
