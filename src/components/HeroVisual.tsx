"use client";

import React, { useState } from "react";

type PillarKey = "finance" | "technology" | "growth";

const PILLARS: Record<
  PillarKey,
  {
    index: string;
    label: string;
    caption: string;
    coordinate: string;
  }
> = {
  finance: {
    index: "01",
    label: "Finance",
    caption: "Structural rigor across reporting, cash architecture, and executive strategy.",
    coordinate: "FOUNDATION LAYER · 30° ISO",
  },
  technology: {
    index: "02",
    label: "Technology",
    caption: "Connected ERP systems and practical AI workflows engineered to scale.",
    coordinate: "SYSTEMS CONDUIT · SYNCED",
  },
  growth: {
    index: "03",
    label: "Growth",
    caption: "Compounding margin clarity and durable operating velocity.",
    coordinate: "TRAJECTORY VECTOR · ACTIVE",
  },
};

export function HeroVisual() {
  const [active, setActive] = useState<PillarKey>("growth");
  const current = PILLARS[active];

  const isFinance = active === "finance";
  const isTech = active === "technology";
  const isGrowth = active === "growth";

  return (
    <div className="relative border border-[#E5E5E5] bg-[#FAFAFA]">
      {/* Architectural registration crosshairs */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[5px] -top-[5px] font-mono text-[10px] leading-none text-[#0A0A0A]/45 select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[5px] -top-[5px] font-mono text-[10px] leading-none text-[#0A0A0A]/45 select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[5px] -left-[5px] font-mono text-[10px] leading-none text-[#0A0A0A]/45 select-none"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[5px] -right-[5px] font-mono text-[10px] leading-none text-[#0A0A0A]/45 select-none"
      >
        +
      </span>

      {/* Minimal monochrome top metadata strip */}
      <div className="flex items-center justify-between border-b border-[#E5E5E5] bg-white px-5 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#525252]">
          PACEGRO // ARCHITECTURE
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#737373]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#057A55] animate-pg-beacon"
            aria-hidden="true"
          />
          {current.coordinate}
        </span>
      </div>

      {/* Pure Abstract Isometric Hexagonal Geometry echoing the PG monogram */}
      <div className="relative bg-white px-4 py-6 sm:px-8 sm:py-8">
        <svg
          viewBox="0 0 480 340"
          className="h-[260px] w-full sm:h-[310px]"
          role="img"
          aria-label="Abstract isometric geometric architecture representing Finance, Technology, and Growth"
        >
          {/* Subtle 30-degree isometric guide lattice */}
          <g stroke="#0A0A0A" strokeOpacity="0.065" strokeWidth="1">
            {/* Outer reference hexagon */}
            <polygon
              points="240,22 382,104 382,236 240,318 98,236 98,104"
              fill="none"
            />
            {/* Mid reference hexagon */}
            <polygon
              points="240,58 350,122 350,218 240,282 130,218 130,122"
              fill="none"
              strokeDasharray="3 5"
            />
            {/* Isometric axes */}
            <line x1="240" y1="22" x2="240" y2="318" />
            <line x1="98" y1="104" x2="382" y2="236" />
            <line x1="382" y1="104" x2="98" y2="236" />
            <line x1="48" y1="236" x2="432" y2="236" strokeOpacity="0.04" />
          </g>

          {/* LAYER 01 — FINANCE: Foundational isometric prism plane */}
          <g
            className="transition-opacity duration-300"
            opacity={isFinance ? 1 : 0.42}
          >
            {/* Base isometric diamond */}
            <polygon
              points="240,188 338,244 240,300 142,244"
              fill={isFinance ? "#0A0A0A" : "#F6F6F7"}
              fillOpacity={isFinance ? 0.06 : 0.9}
              stroke="#0A0A0A"
              strokeWidth={isFinance ? "1.75" : "1"}
            />
            {/* Inner foundation facets */}
            <polyline
              points="166,230 240,272 314,230"
              fill="none"
              stroke="#0A0A0A"
              strokeWidth={isFinance ? "1.4" : "0.9"}
              strokeOpacity="0.7"
            />
            <polyline
              points="190,216 240,245 290,216"
              fill="none"
              stroke="#0A0A0A"
              strokeWidth="1"
              strokeOpacity="0.45"
            />
          </g>

          {/* LAYER 02 — TECHNOLOGY: Interlocking isometric conduits & geometric frame */}
          <g
            className="transition-opacity duration-300"
            opacity={isTech ? 1 : 0.55}
          >
            {/* Structural architectural cube / interlocking PG-inspired hex facets */}
            <polygon
              points="240,72 338,128 338,212 240,268 142,212 142,128"
              fill="none"
              stroke="#0A0A0A"
              strokeWidth={isTech ? "2" : "1.25"}
            />
            {/* Inner stepped interlocking ribs */}
            <path
              d="M 142 170 L 240 114 L 308 153 L 308 196 L 240 235 L 172 196"
              fill="none"
              stroke="#0A0A0A"
              strokeWidth={isTech ? "2" : "1.25"}
              strokeLinejoin="miter"
            />
            {/* Animated subtle data conduit along the interlocking diagonal */}
            <path
              d="M 142 212 L 240 156 L 338 100"
              fill="none"
              stroke="#0A0A0A"
              strokeWidth={isTech ? "2.2" : "1.2"}
              strokeDasharray="6 18"
              className="animate-pg-flow"
            />
            {/* Precision square geometric nodes */}
            {[
              [142, 128],
              [240, 72],
              [338, 128],
              [338, 212],
              [240, 268],
              [142, 212],
              [240, 156],
            ].map(([cx, cy], idx) => (
              <rect
                key={idx}
                x={cx - 3.5}
                y={cy - 3.5}
                width="7"
                height="7"
                fill={isTech && idx === 6 ? "#057A55" : "#FFFFFF"}
                stroke="#0A0A0A"
                strokeWidth="1.5"
              />
            ))}
          </g>

          {/* LAYER 03 — GROWTH: Surgical emerald ascending isometric trajectory */}
          <g
            className="transition-opacity duration-300"
            opacity={isGrowth ? 1 : 0.7}
          >
            {/* Stepped isometric forward progression rising through the structure */}
            <path
              d="M 110 250 L 176 212 L 176 182 L 240 146 L 240 118 L 364 46"
              fill="none"
              stroke="#057A55"
              strokeWidth={isGrowth ? "2.6" : "1.75"}
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            {/* Subtle kinetic signal pulse along the growth vector */}
            <path
              d="M 110 250 L 176 212 L 176 182 L 240 146 L 240 118 L 364 46"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="1.5"
              strokeDasharray="5 43"
              className="animate-pg-flow"
            />
            {/* Crisp geometric arrowhead */}
            <polyline
              points="346,45 364,46 356,62"
              fill="none"
              stroke="#057A55"
              strokeWidth={isGrowth ? "2.6" : "1.75"}
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            {/* Apex pulse ring */}
            <circle
              cx="364"
              cy="46"
              r="9"
              fill="#057A55"
              fillOpacity="0.14"
              className="animate-pg-beacon"
            />
          </g>

          {/* Minimal technical coordinates */}
          <g
            fontFamily="var(--font-jetbrains-mono), monospace"
            fontSize="9.5"
            fill="#737373"
            letterSpacing="0.12em"
          >
            <text x="16" y="324">FIG. 01 — INTEGRATED OPERATING MODEL</text>
            <text x="464" y="324" textAnchor="end">
              {current.index} / 03
            </text>
          </g>
        </svg>
      </div>

      {/* Caption + hairline interactive 3-pillar switcher */}
      <div className="border-t border-[#E5E5E5] bg-[#FAFAFA] px-5 py-4">
        <p className="min-h-[40px] text-xs leading-relaxed text-[#525252]">
          {current.caption}
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Pacegro core pillars"
        className="grid grid-cols-3 divide-x divide-[#E5E5E5] border-t border-[#E5E5E5] bg-white"
      >
        {(["finance", "technology", "growth"] as const).map((key) => {
          const item = PILLARS[key];
          const selected = active === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(key)}
              className={`group flex cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors ${
                selected
                  ? "bg-[#0A0A0A] text-white"
                  : "bg-white text-[#525252] hover:bg-[#F6F6F7] hover:text-[#0A0A0A]"
              }`}
            >
              <span className="font-mono text-[10px] tracking-[0.12em] opacity-70">
                {item.index}
              </span>
              <span className="font-display text-xs font-medium tracking-wide uppercase">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
