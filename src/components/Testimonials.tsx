import SectionLabel from "./SectionLabel";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { TESTIMONIALS } from "@/lib/constants";

const TEAL       = "#1A9080";
const TEAL_LIGHT = "#2BB5A4";
const BLUE       = "#1E5A9C";
const WHITE      = "#FFFFFF";
const NAVY       = "#06111E";

export default function Testimonials() {
  const pad = "clamp(1rem, 5vw, 4rem)";
  const sec = "clamp(60px, 10vw, 120px)";

  const items = TESTIMONIALS.map((t) => ({
    quote: t.text,
    name:  t.name,
    title: t.role,
    stars: t.stars,
  }));

  return (
    <section id="testimonials" style={{ padding: `${sec} 0`, background: NAVY, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(to right, ${BLUE}, ${TEAL}, ${TEAL_LIGHT})` }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", paddingLeft: pad, paddingRight: pad }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <SectionLabel text="Parents Speak" center dark />
          <h2 className="bebas" style={{ fontSize: "clamp(38px,6vw,76px)", lineHeight: .92, color: WHITE }}>
            WHAT PARENTS <span style={{ color: TEAL }}>SAY</span>
          </h2>
        </div>
      </div>

      {/* Full-width marquee */}
      <InfiniteMovingCards items={items} direction="left" speed="normal" pauseOnHover />

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: `linear-gradient(to right, ${TEAL_LIGHT}, ${TEAL}, ${BLUE})` }} />
    </section>
  );
}
