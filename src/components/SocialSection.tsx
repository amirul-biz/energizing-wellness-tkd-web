import SectionLabel from "./SectionLabel";
import { SOCIALS } from "@/lib/constants";

const NAVY      = "#06111E";
const MUTED     = "#5A7A95";
const OFF_WHITE = "#F4F8FB";

export default function SocialSection() {
  const pad = "clamp(1rem, 5vw, 4rem)";

  return (
    <section style={{ padding: `clamp(40px,6vw,80px) ${pad}`, background: OFF_WHITE }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", textAlign: "center" }}>
        <SectionLabel text="Follow Us" center />
        <h2 className="bebas" style={{ fontSize: "clamp(32px,5vw,56px)", lineHeight: .95, color: NAVY, marginBottom: 8 }}>
          STAY <span style={{ color: "#1A9080" }}>CONNECTED</span>
        </h2>
        <p style={{ color: MUTED, fontSize: 14, marginBottom: 36 }}>Follow our journey on social media for training highlights, competition updates, and club news.</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          {SOCIALS.map(({ icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label={label}>
              <i className={`bi ${icon}`} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
