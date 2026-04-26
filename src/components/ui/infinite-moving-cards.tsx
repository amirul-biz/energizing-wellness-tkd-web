"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Item {
  quote: string;
  name: string;
  title: string;
  stars?: number;
}

interface InfiniteMovingCardsProps {
  items: Item[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}

export function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  className,
}: InfiniteMovingCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef  = useRef<HTMLUListElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !scrollerRef.current) return;
    // Guard: only clone once (React Strict Mode fires effects twice in dev)
    if (scrollerRef.current.getAttribute("data-cloned")) return;
    scrollerRef.current.setAttribute("data-cloned", "true");

    // Duplicate items for seamless loop
    Array.from(scrollerRef.current.children).forEach((item) =>
      scrollerRef.current!.appendChild(item.cloneNode(true))
    );

    containerRef.current.style.setProperty(
      "--animation-direction",
      direction === "left" ? "normal" : "reverse"
    );
    containerRef.current.style.setProperty(
      "--animation-duration",
      speed === "fast" ? "20s" : speed === "normal" ? "40s" : "80s"
    );
    setStarted(true);
  }, [direction, speed]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 overflow-hidden",
        "[mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex min-w-full shrink-0 gap-5 py-4 w-max flex-nowrap",
          started && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((item, idx) => (
          <li
            key={idx}
            className="w-[380px] max-w-full relative flex-shrink-0 rounded-2xl px-8 py-7"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {/* Stars */}
            {item.stars && (
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined"
                    style={{ color: i < item.stars! ? "#1A9080" : "#DCE9F2", fontSize: 16 }}
                  >
                    star
                  </span>
                ))}
              </div>
            )}

            {/* Quote mark */}
            <span
              className="bebas"
              style={{ display: "block", fontSize: 56, color: "#1A9080", opacity: 0.15, lineHeight: 0.8, marginBottom: 8, userSelect: "none" }}
            >
              &quot;
            </span>

            {/* Quote text */}
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.9, marginBottom: 24 }}>
              {item.quote}
            </p>

            {/* Author */}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 16 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF" }}>{item.name}</p>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 3 }}>{item.title}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
