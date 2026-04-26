import SectionLabel from "./SectionLabel";
import { EXPECT_ITEMS } from "@/lib/constants";

const TEAL      = "#1A9080";
const NAVY      = "#06111E";
const MUTED     = "#5A7A95";
const WHITE     = "#FFFFFF";
const OFF_WHITE = "#F4F8FB";
const BORDER    = "#DCE9F2";

export default function Expect() {
  const pad = "clamp(1rem, 5vw, 4rem)";
  const sec = "clamp(60px, 10vw, 120px)";

  return (
    <section id="expect" style={{ padding: `${sec} ${pad}`, background: OFF_WHITE }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <SectionLabel text="What to Expect" center />
          <h2 className="bebas" style={{ fontSize: "clamp(38px,6vw,72px)", lineHeight: .92, color: NAVY }}>
            WHAT YOU CAN <span style={{ color: TEAL }}>LOOK FORWARD TO</span>
          </h2>
        </div>
        <div className="four-col" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "1.25rem" }}>
          {EXPECT_ITEMS.map(({ icon, title, desc }) => (
            <div key={title} className="expect-card" style={{ background: WHITE, border: `1px solid ${BORDER}`, padding: "2rem", textAlign: "center" }}>
              <div style={{ width: 64, height: 64, background: `${TEAL}14`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                <span className="material-symbols-outlined" style={{ color: TEAL, fontSize: 28 }}>{icon}</span>
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: NAVY, marginBottom: 12 }}>{title}</h3>
              <p style={{ fontSize: 13, color: MUTED, lineHeight: 1.8 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
