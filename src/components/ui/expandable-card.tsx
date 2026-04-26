"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useOutsideClick } from "@/hooks/use-outside-click";
import WaIcon from "@/components/WaIcon";
import { Service } from "@/lib/constants";

const TEAL  = "#1A9080";
const NAVY  = "#06111E";
const MUTED = "#5A7A95";
const WHITE = "#FFFFFF";

// ── Arrow button ──────────────────────────────────────────
function ArrowBtn({ dir, onClick }: { dir: "prev" | "next"; onClick: (e: React.MouseEvent) => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 32, height: 32, borderRadius: "50%",
        background: "rgba(255,255,255,0.92)",
        border: "1px solid rgba(0,0,0,0.08)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", flexShrink: 0,
        transition: "background .15s, transform .15s",
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = TEAL; (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.08)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.92)"; (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {dir === "prev"
          ? <polyline points="15 18 9 12 15 6" />
          : <polyline points="9 18 15 12 9 6" />}
      </svg>
    </button>
  );
}

// ── Dot indicators ────────────────────────────────────────
function Dots({ count, active }: { count: number; active: number }) {
  return (
    <div style={{ display: "flex", gap: 5, justifyContent: "center" }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} style={{ width: i === active ? 16 : 6, height: 6, borderRadius: 999, background: i === active ? TEAL : "rgba(255,255,255,0.5)", transition: "all .3s" }} />
      ))}
    </div>
  );
}

// ── Single service card with image slider ─────────────────
function ServiceCard({ svc, onOpen, id }: { svc: Service; onOpen: () => void; id: string }) {
  const [slide, setSlide] = useState(0);
  const total = svc.images.length;

  const prev = (e: React.MouseEvent) => { e.stopPropagation(); setSlide(s => (s - 1 + total) % total); };
  const next = (e: React.MouseEvent) => { e.stopPropagation(); setSlide(s => (s + 1) % total); };

  return (
    <motion.li
      layoutId={`card-${svc.title}-${id}`}
      onClick={onOpen}
      style={{ borderRadius: 16, overflow: "hidden", background: WHITE, border: "1px solid #DCE9F2", cursor: "pointer", boxShadow: "0 2px 12px rgba(6,17,30,0.06)", listStyle: "none" }}
      whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(26,144,128,0.15)" }}
      transition={{ duration: 0.2 }}
    >
      {/* Image slider */}
      <motion.div layoutId={`image-${svc.title}-${id}`} style={{ position: "relative", height: 200, overflow: "hidden", background: "#0a1628" }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={slide}
            src={svc.images[slide]}
            alt={svc.title}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
          />
        </AnimatePresence>

        {/* Bottom gradient */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 40%, rgba(6,17,30,0.55))", pointerEvents: "none" }} />

        {/* Icon badge */}
        <div style={{ position: "absolute", bottom: 12, left: 12, width: 38, height: 38, background: "rgba(6,17,30,0.7)", backdropFilter: "blur(6px)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${TEAL}55` }}>
          <span className="material-symbols-outlined" style={{ color: TEAL, fontSize: 20 }}>{svc.icon}</span>
        </div>

        {/* Prev / Next arrows */}
        {total > 1 && (
          <div
            style={{ position: "absolute", bottom: 10, right: 10, display: "flex", gap: 6, alignItems: "center" }}
            onClick={e => e.stopPropagation()}
          >
            <ArrowBtn dir="prev" onClick={prev} />
            <ArrowBtn dir="next" onClick={next} />
          </div>
        )}

        {/* Dots */}
        {total > 1 && (
          <div style={{ position: "absolute", top: 10, left: "50%", transform: "translateX(-50%)" }} onClick={e => e.stopPropagation()}>
            <Dots count={total} active={slide} />
          </div>
        )}
      </motion.div>

      {/* Card body */}
      <div style={{ padding: "16px 18px 20px" }}>
        <motion.h3
          layoutId={`title-${svc.title}-${id}`}
          style={{ fontSize: 15, fontWeight: 700, color: NAVY, marginBottom: 8, lineHeight: 1.3 }}
        >
          {svc.title}
        </motion.h3>
        <motion.p
          layoutId={`desc-${svc.title}-${id}`}
          style={{ fontSize: 13, color: MUTED, lineHeight: 1.75 }}
        >
          {svc.desc}
        </motion.p>
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 5, color: TEAL }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Read More</span>
          <span className="material-symbols-outlined" style={{ fontSize: 14 }}>arrow_forward</span>
        </div>
      </div>
    </motion.li>
  );
}

// ── Larger carousel arrow (bottom nav) ───────────────────
function CarouselArrowBtn({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 44, height: 44, borderRadius: "50%",
        background: "#FFFFFF",
        border: "1.5px solid #DCE9F2",
        boxShadow: "0 2px 12px rgba(6,17,30,0.10)",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", flexShrink: 0,
        transition: "background .18s, border-color .18s, transform .15s",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLButtonElement).style.background = TEAL;
        (e.currentTarget as HTMLButtonElement).style.borderColor = TEAL;
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.08)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLButtonElement).style.background = "#FFFFFF";
        (e.currentTarget as HTMLButtonElement).style.borderColor = "#DCE9F2";
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
      }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {dir === "prev"
          ? <polyline points="15 18 9 12 15 6" />
          : <polyline points="9 18 15 12 9 6" />}
      </svg>
    </button>
  );
}

// ── Main export ───────────────────────────────────────────
interface Props {
  services: Service[];
  active:   Service | null;
  onOpen:   (s: Service) => void;
  onClose:  () => void;
}

export function ExpandableServiceCards({ services, active, onOpen, onClose }: Props) {
  const modalRef  = useRef<HTMLDivElement>(null);
  const id        = useId();
  const [modalSlide, setModalSlide] = useState(0);
  const [mobileIdx, setMobileIdx]   = useState(0);
  const [direction, setDirection]   = useState(1);

  const mobilePrev = () => { setDirection(-1); setMobileIdx(i => (i - 1 + services.length) % services.length); };
  const mobileNext = () => { setDirection(1);  setMobileIdx(i => (i + 1) % services.length); };

  useOutsideClick(modalRef, onClose);

  useEffect(() => {
    if (active) setModalSlide(0);
  }, [active]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.body.style.overflow = active ? "hidden" : "auto";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = "auto"; };
  }, [active, onClose]);

  const totalSlides = active?.images.length ?? 0;
  const prevSlide   = () => setModalSlide(s => (s - 1 + totalSlides) % totalSlides);
  const nextSlide   = () => setModalSlide(s => (s + 1) % totalSlides);

  return (
    <>
      {/* ── Expanded overlay ─────────────────────────── */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90]"
            style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)" }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 z-[100] grid place-items-center p-4">
            {/* X button */}
            <motion.button
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute top-4 right-4 flex items-center justify-center rounded-full bg-white"
              style={{ width: 32, height: 32, border: "none", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.2)" }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={NAVY} strokeWidth="2.5" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </motion.button>

            {/* Modal */}
            <motion.div
              layoutId={`card-${active.title}-${id}`}
              ref={modalRef}
              style={{ width: "100%", maxWidth: 500, maxHeight: "90vh", borderRadius: 24, background: WHITE, overflow: "hidden", boxShadow: "0 32px 80px rgba(0,0,0,0.4)", display: "flex", flexDirection: "column" }}
            >
              {/* Modal image slider */}
              <motion.div layoutId={`image-${active.title}-${id}`} style={{ position: "relative", height: 260, flexShrink: 0, background: "#0a1628" }}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={modalSlide}
                    src={active.images[modalSlide]}
                    alt={active.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
                  />
                </AnimatePresence>

                {/* Dots */}
                {totalSlides > 1 && (
                  <div style={{ position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)" }}>
                    <Dots count={totalSlides} active={modalSlide} />
                  </div>
                )}

                {/* Icon badge */}
                <div style={{ position: "absolute", bottom: 16, left: 16, width: 48, height: 48, background: "rgba(6,17,30,0.75)", backdropFilter: "blur(8px)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${TEAL}66` }}>
                  <span className="material-symbols-outlined" style={{ color: TEAL, fontSize: 24 }}>{active.icon}</span>
                </div>

                {/* Prev / Next arrows */}
                {totalSlides > 1 && (
                  <div style={{ position: "absolute", bottom: 16, right: 16, display: "flex", gap: 8 }}>
                    <ArrowBtn dir="prev" onClick={e => { e.stopPropagation(); prevSlide(); }} />
                    <ArrowBtn dir="next" onClick={e => { e.stopPropagation(); nextSlide(); }} />
                  </div>
                )}
              </motion.div>

              {/* Header */}
              <div style={{ padding: "16px 20px 12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexShrink: 0 }}>
                <div>
                  <motion.h3 layoutId={`title-${active.title}-${id}`} style={{ fontSize: 17, fontWeight: 700, color: NAVY, lineHeight: 1.2 }}>
                    {active.title}
                  </motion.h3>
                  <motion.p layoutId={`desc-${active.title}-${id}`} style={{ fontSize: 13, color: MUTED, marginTop: 4, lineHeight: 1.5 }}>
                    {active.desc}
                  </motion.p>
                </div>
                <a
                  href={`https://wa.me/60123456789?text=Hi%20EW%20Taekwondo!%20I%27m%20interested%20in%20the%20${encodeURIComponent(active.title)}.`}
                  target="_blank" rel="noopener noreferrer"
                  style={{ flexShrink: 0, display: "inline-flex", alignItems: "center", gap: 6, background: "#1ebe5d", color: WHITE, textDecoration: "none", padding: "10px 16px", fontFamily: "'Roboto',sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", borderRadius: 999 }}
                >
                  <WaIcon /> Enquire
                </a>
              </div>

              {/* Details — scrollable */}
              <div style={{ padding: "0 20px 24px", overflowY: "auto", flex: 1 }}>
                <div style={{ borderTop: "1px solid #DCE9F2", paddingTop: 16 }}>
                  <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: 3, color: TEAL, textTransform: "uppercase", marginBottom: 14 }}>
                    What&apos;s included
                  </p>
                  <motion.ul
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    style={{ display: "flex", flexDirection: "column", gap: 11, padding: 0, margin: 0, listStyle: "none" }}
                  >
                    {active.details.map((point, i) => (
                      <li key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                        <span className="material-symbols-outlined" style={{ color: TEAL, fontSize: 16, flexShrink: 0, marginTop: 2 }}>check_circle</span>
                        <span style={{ fontSize: 13, color: "#374151", lineHeight: 1.65 }}>{point}</span>
                      </li>
                    ))}
                  </motion.ul>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Desktop: 3-col grid ──────────────────────── */}
      <ul
        className="desktop-grid three-col"
        style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem", padding: 0, margin: 0 }}
      >
        {services.map((svc) => (
          <ServiceCard key={svc.title} svc={svc} onOpen={() => onOpen(svc)} id={id} />
        ))}
      </ul>

      {/* ── Mobile: one card at a time carousel ──────── */}
      <div className="mobile-carousel">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={mobileIdx}
            initial={{ opacity: 0, x: direction * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -60 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <ServiceCard
              svc={services[mobileIdx]}
              onOpen={() => onOpen(services[mobileIdx])}
              id={`mob-${id}`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Bottom prev / counter / next */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, marginTop: 20 }}>
          <CarouselArrowBtn dir="prev" onClick={mobilePrev} />
          <span style={{ fontSize: 13, fontWeight: 700, color: MUTED, letterSpacing: 1, minWidth: 40, textAlign: "center" }}>
            {mobileIdx + 1} <span style={{ opacity: 0.4 }}>/</span> {services.length}
          </span>
          <CarouselArrowBtn dir="next" onClick={mobileNext} />
        </div>
      </div>
    </>
  );
}
