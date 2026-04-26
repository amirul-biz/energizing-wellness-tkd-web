import SectionLabel from "./SectionLabel";

const TEAL  = "#1A9080";
const BLUE  = "#1E5A9C";
const NAVY  = "#06111E";
const MUTED = "#5A7A95";
const WHITE = "#FFFFFF";
const OFF_WHITE = "#F4F8FB";
const BORDER    = "#DCE9F2";

export default function About() {
  const pad = "clamp(1rem, 5vw, 4rem)";
  const sec = "clamp(60px, 10vw, 120px)";

  return (
    <section id="about" style={{ padding: `${sec} ${pad}`, background: WHITE, position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(to right, ${BLUE}, ${TEAL}, #2BB5A4)` }} />
      <div className="two-col" style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(2rem,6vw,6rem)", alignItems: "center" }}>
        <div>
          <SectionLabel text="About Us" />
          <h2 className="bebas" style={{ fontSize: "clamp(38px,6vw,76px)", lineHeight: .92, marginBottom: 28, color: NAVY }}>
            MORE THAN A CLUB.<br /><span style={{ color: TEAL }}>A LEGACY.</span>
          </h2>
          <p style={{ color: MUTED, lineHeight: 1.85, marginBottom: 18, fontSize: 15 }}>
            EW Taekwondo Excellence Centre has been shaping champions for over two decades. We don&apos;t just train athletes — we develop disciplined individuals with the courage to compete on the world stage.
          </p>
          <p style={{ color: MUTED, lineHeight: 1.85, fontSize: 15 }}>
            Recognized nationally and internationally, our proven track record spans every major competition on the Malaysian circuit and beyond.
          </p>
          <div style={{ marginTop: 44, display: "flex", gap: "2.5rem", flexWrap: "wrap" }}>
            {([["National","Recognition"],["International","Presence"],["20+","Years Active"]] as [string,string][]).map(([top, bot]) => (
              <div key={top} style={{ borderLeft: `3px solid ${TEAL}`, paddingLeft: 14 }}>
                <div className="bebas" style={{ fontSize: 22, color: NAVY }}>{top}</div>
                <div style={{ fontSize: 11, color: MUTED, letterSpacing: 1, textTransform: "uppercase" }}>{bot}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", top: -14, left: -14, width: 60, height: 60, border: `2px solid ${TEAL}33` }} />
          <div style={{ background: OFF_WHITE, padding: "clamp(1.5rem,4vw,3rem)", position: "relative", zIndex: 1, border: `1px solid ${BORDER}`, borderRadius: 16 }}>
            <span className="bebas" style={{ display: "block", fontSize: "clamp(80px,13vw,130px)", color: TEAL, lineHeight: 1, opacity: .1, userSelect: "none" }}>20</span>
            <div style={{ marginTop: -24, position: "relative", zIndex: 1 }}>
              <span className="bebas" style={{ fontSize: "clamp(26px,4vw,40px)", display: "block", marginBottom: 12, lineHeight: 1.1, color: NAVY }}>YEARS OF EXCELLENCE</span>
              <p style={{ color: MUTED, fontSize: 14, lineHeight: 1.75 }}>
                Founded with a single mat and an unbreakable vision. Today, EW Taekwondo stands as one of Malaysia&apos;s most respected excellence centres — building not just fighters, but leaders.
              </p>
            </div>
            <div style={{ marginTop: 28, padding: "18px 0 0", borderTop: `1px solid ${BORDER}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className="material-symbols-outlined" style={{ color: TEAL, fontSize: 15 }}>location_on</span>
                <span style={{ fontSize: 11, color: MUTED, letterSpacing: 2, textTransform: "uppercase" }}>Kuala Lumpur, Malaysia</span>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", bottom: -14, right: -14, width: 60, height: 60, border: `2px solid ${BLUE}33` }} />
        </div>
      </div>
    </section>
  );
}
