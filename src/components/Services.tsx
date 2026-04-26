"use client";

import { useState } from "react";
import SectionLabel from "./SectionLabel";
import { ExpandableServiceCards } from "./ui/expandable-card";
import { SERVICES, Service } from "@/lib/constants";

const TEAL      = "#1A9080";
const NAVY      = "#06111E";
const OFF_WHITE = "#F4F8FB";
const MUTED     = "#5A7A95";

export default function Services() {
  const [active, setActive] = useState<Service | null>(null);

  const pad = "clamp(1rem, 5vw, 4rem)";
  const sec = "clamp(60px, 10vw, 120px)";

  return (
    <section id="services" style={{ padding: `${sec} ${pad}`, background: OFF_WHITE }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 52, flexWrap: "wrap", gap: 20 }}>
          <div>
            <SectionLabel text="What We Offer" />
            <h2 className="bebas" style={{ fontSize: "clamp(38px,6vw,76px)", lineHeight: .92, color: NAVY }}>
              OUR <span style={{ color: TEAL }}>CLASSES</span>
            </h2>
          </div>
          <p style={{ color: MUTED, fontSize: 14, maxWidth: 300, lineHeight: 1.75 }}>
            Five programs designed to take you from first kick to the national podium.
          </p>
        </div>

        <ExpandableServiceCards
          services={SERVICES}
          active={active}
          onOpen={setActive}
          onClose={() => setActive(null)}
        />
      </div>
    </section>
  );
}
