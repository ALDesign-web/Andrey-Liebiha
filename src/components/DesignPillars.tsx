"use client";

import React from "react";
import { Smartphone, Sparkles, TrendingUp, Component } from "lucide-react";
import { SKILL_PILLARS } from "@/data/portfolioData";

/**
 * Miniature architectural thumb-zone schematic illustrating natural 50mm reach
 * and 48px+ bottom-dock hit targets on a 9:19.5 portrait viewport.
 */
function ThumbZoneDiagram() {
  return (
    <div
      aria-hidden="true"
      className="relative rounded-2xl bg-[#0a0b0e] border border-white/[0.08] p-4 flex items-center justify-center overflow-hidden min-h-[210px]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_85%,rgba(255,114,53,0.14),transparent_62%)]" />
      <svg
        viewBox="0 0 180 210"
        fill="none"
        className="w-full max-w-[180px] h-auto relative z-10"
      >
        {/* Subtle blueprint grid */}
        <path
          d="M0 42H180M0 84H180M0 126H180M0 168H180M45 0V210M90 0V210M135 0V210"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
        {/* Portrait device shell */}
        <rect
          x="42"
          y="12"
          width="96"
          height="186"
          rx="20"
          fill="#12141a"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.2"
        />
        {/* Dynamic Island */}
        <rect x="76" y="20" width="28" height="7" rx="3.5" fill="#07080a" />

        {/* Clip inside portrait viewport */}
        <defs>
          <clipPath id="pillar-phone-clip">
            <rect x="45" y="15" width="90" height="180" rx="17" />
          </clipPath>
        </defs>

        <g clipPath="url(#pillar-phone-clip)">
          {/* Stretch reach arc */}
          <circle
            cx="132"
            cy="192"
            r="102"
            fill="rgba(255,255,255,0.025)"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          {/* Natural 50mm thumb arc */}
          <circle
            cx="132"
            cy="192"
            r="64"
            fill="rgba(255,114,53,0.13)"
            stroke="#ff7235"
            strokeWidth="1.4"
          />
          {/* Passive top telemetry pills */}
          <rect x="54" y="38" width="34" height="6" rx="3" fill="rgba(255,255,255,0.14)" />
          <rect x="96" y="38" width="30" height="6" rx="3" fill="rgba(255,255,255,0.09)" />
          {/* Primary thumb-zone dock */}
          <rect
            x="53"
            y="148"
            width="74"
            height="24"
            rx="8"
            fill="#ff7235"
          />
          <rect x="74" y="158" width="32" height="4" rx="2" fill="#08090a" />
          {/* Home bar */}
          <rect x="74" y="185" width="32" height="2.5" rx="1.25" fill="rgba(255,255,255,0.32)" />
        </g>

        {/* Dimension callout */}
        <text
          x="14"
          y="163"
          fill="#ff8547"
          fontSize="8.5"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
        >
          48px
        </text>
        <line
          x1="36"
          y1="150"
          x2="36"
          y2="170"
          stroke="#ff7235"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
      </svg>
    </div>
  );
}

/**
 * Compact harmonic spring response curve + live state-machine nodes for Motion/Rive card.
 */
function SpringMotionDiagram() {
  return (
    <div
      aria-hidden="true"
      className="relative rounded-2xl bg-[#0a0b0e] border border-white/[0.08] p-4 overflow-hidden"
    >
      <div className="flex items-center justify-between text-[10px] font-mono text-[#adb3b7] mb-3">
        <span className="inline-flex items-center gap-1.5 text-[#e7ece5]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff7235]" />
          SM1 · k=420 c=34
        </span>
        <span className="tabular-nums text-[#ff8547]">60fps · &lt;15 KB</span>
      </div>

      <svg viewBox="0 0 260 66" fill="none" className="w-full h-[64px]">
        <defs>
          <linearGradient id="pillarSpringFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff7235" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#ff7235" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1="4"
          y1="24"
          x2="256"
          y2="24"
          stroke="rgba(255,255,255,0.12)"
          strokeDasharray="3 3"
        />
        <path
          d="M4 58 C 28 56, 40 12, 64 13 C 86 14, 96 29, 120 24 C 142 21, 158 25, 188 24 L 256 24 L 256 62 L 4 62 Z"
          fill="url(#pillarSpringFill)"
        />
        <path
          d="M4 58 C 28 56, 40 12, 64 13 C 86 14, 96 29, 120 24 C 142 21, 158 25, 188 24 L 256 24"
          stroke="#ff7235"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="64" cy="13" r="3.5" fill="#0a0b0e" stroke="#ff7235" strokeWidth="2" />
        <circle cx="188" cy="24" r="3" fill="#ff7235" />
      </svg>

      <div className="mt-2.5 flex items-center justify-between gap-1.5 text-[10px] font-mono">
        {["Idle", "Hover", "Press", "Settle"].map((state, idx) => (
          <span
            key={state}
            className={`px-2 py-0.5 rounded-md border ${
              idx === 2
                ? "bg-[#ff7235]/15 border-[#ff7235]/45 text-[#ff8547]"
                : "bg-white/[0.03] border-white/[0.07] text-[#adb3b7]"
            }`}
          >
            {state}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Verified conversion funnel telemetry micro-widget for CRO card.
 */
function ConversionTelemetryCard() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl bg-[#0a0b0e] border border-white/[0.08] p-4 space-y-3"
    >
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#adb3b7] block">
            Verified Lift
          </span>
          <span className="text-3xl font-semibold font-mono tracking-tight text-[#ff7235] tabular-nums">
            +141.6%
          </span>
        </div>
        <div className="text-right font-mono">
          <span className="text-[10px] text-[#adb3b7] block">Checkout Time</span>
          <span className="text-sm font-semibold text-[#f2f5f1] tabular-nums">45s</span>
        </div>
      </div>

      <div className="space-y-2 pt-2 border-t border-white/[0.06] text-[10px] font-mono">
        <div className="space-y-1">
          <div className="flex justify-between text-[#adb3b7]">
            <span>Legacy 5-Step Cart</span>
            <span className="tabular-nums">2.4% CVR</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div className="h-full w-[41%] rounded-full bg-white/30" />
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[#f2f5f1]">
            <span>Inline 3-Field Express</span>
            <span className="text-[#ff8547] tabular-nums">5.8% CVR</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
            <div className="h-full w-full rounded-full bg-[#ff7235]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Token bridge micro-spec demonstrating Figma-to-Code design system alignment.
 */
function TokenBridgeCard() {
  const tokenRows = [
    { token: "radius.sheet", value: "28px", target: "SwiftUI / CSS" },
    { token: "accent.primary", value: "#ff7235", target: "WCAG AA" },
    { token: "touch.minimum", value: "48px", target: "HIG / M3" },
  ];

  return (
    <div
      aria-hidden="true"
      className="rounded-2xl bg-[#0a0b0e] border border-white/[0.08] p-4 flex flex-col justify-between gap-3"
    >
      <div className="flex items-center justify-between text-[10px] font-mono pb-2.5 border-b border-white/[0.07]">
        <span className="text-[#ff8547] uppercase tracking-wider">Figma -&gt; Code</span>
        <span className="text-[#adb3b7]">tokens.json</span>
      </div>

      <div className="space-y-2 font-mono text-[11px]">
        {tokenRows.map((row) => (
          <div
            key={row.token}
            className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] border border-white/[0.06] px-2.5 py-2"
          >
            <span className="text-[#e7ece5] truncate">{row.token}</span>
            <div className="flex items-center gap-2 shrink-0">
              {row.value.startsWith("#") && (
                <span
                  className="w-2.5 h-2.5 rounded-full border border-white/20"
                  style={{ backgroundColor: row.value }}
                />
              )}
              <span className="text-[#ff8547] tabular-nums">{row.value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-[#adb3b7]">
        <span>Variables · Modes</span>
        <span className="text-[#e7ece5]">React · SwiftUI · Rive</span>
      </div>
    </div>
  );
}

export function DesignPillars() {
  const [mobilePillar, motionPillar, conversionPillar, systemsPillar] = SKILL_PILLARS;

  return (
    <section
      id="pillars"
      className="py-16 sm:py-28 bg-[#0d0f12] border-b border-white/[0.06] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Single-Line Section Header */}
        <div className="mb-10 sm:mb-14">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#ff7235] mb-3">
            Design Approach · Craft Pillars
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.1rem] font-semibold tracking-tight text-[#f2f5f1] leading-[1.08] lg:whitespace-nowrap">
            Grounded in ergonomics, built with motion.
          </h2>
        </div>

        {/* Asymmetric 2-Row Bento Grid (7+5 / 5+7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Tile 1 (7 cols): Primary Mobile UX/UI & Ergonomics */}
          {mobilePillar && (
            <article className="lg:col-span-7 tm-hover-lift relative rounded-3xl bg-[#121316] border border-white/[0.09] p-6 sm:p-8 overflow-hidden flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-12 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(255,114,53,0.12)_0%,transparent_70%)] blur-2xl"
              />
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center h-full">
                <div className="md:col-span-7 flex flex-col justify-between gap-5 h-full">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <span className="w-8 h-8 rounded-lg bg-[#ff7235]/12 border border-[#ff7235]/30 flex items-center justify-center">
                        <Smartphone className="w-4 h-4 text-[#ff7235]" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-mono text-[#ff8547]">
                        {mobilePillar.focusArea}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#f2f5f1] tracking-tight mb-2.5">
                      {mobilePillar.title}
                    </h3>
                    <p className="text-sm text-[#adb3b7] leading-relaxed">
                      {mobilePillar.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {mobilePillar.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-[#08090a] border border-white/[0.08] text-[11px] font-mono text-[#e7ece5]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5">
                  <ThumbZoneDiagram />
                </div>
              </div>
            </article>
          )}

          {/* Tile 2 (5 cols): Motion Choreography & Rive */}
          {motionPillar && (
            <article className="lg:col-span-5 tm-hover-lift rounded-3xl bg-[#121316] border border-white/[0.09] p-6 sm:p-8 flex flex-col justify-between gap-5">
              <SpringMotionDiagram />

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#ff7235]" aria-hidden="true" />
                    <span className="text-xs font-mono uppercase tracking-wider text-[#adb3b7]">
                      {motionPillar.tag}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#ff8547]">
                    {motionPillar.focusArea}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#f2f5f1] tracking-tight">
                  {motionPillar.title}
                </h3>
                <p className="text-sm text-[#adb3b7] leading-relaxed">
                  {motionPillar.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {motionPillar.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-[#08090a] border border-white/[0.08] text-[11px] font-mono text-[#e7ece5]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          )}

          {/* Tile 3 (5 cols): Conversion-Led Product Flows */}
          {conversionPillar && (
            <article className="lg:col-span-5 tm-hover-lift rounded-3xl bg-[#121316] border border-white/[0.09] p-6 sm:p-8 flex flex-col justify-between gap-5">
              <ConversionTelemetryCard />

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#ff7235]" aria-hidden="true" />
                    <span className="text-xs font-mono uppercase tracking-wider text-[#adb3b7]">
                      {conversionPillar.tag}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-[#ff8547]">
                    {conversionPillar.focusArea}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#f2f5f1] tracking-tight">
                  {conversionPillar.title}
                </h3>
                <p className="text-sm text-[#adb3b7] leading-relaxed">
                  {conversionPillar.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {conversionPillar.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-[#08090a] border border-white/[0.08] text-[11px] font-mono text-[#e7ece5]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          )}

          {/* Tile 4 (7 cols): Design Systems & Code Handoff */}
          {systemsPillar && (
            <article className="lg:col-span-7 tm-hover-lift relative rounded-3xl bg-[#121316] border border-white/[0.09] p-6 sm:p-8 overflow-hidden flex flex-col justify-between">
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center h-full">
                <div className="md:col-span-7 flex flex-col justify-between gap-5 h-full">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-4">
                      <span className="w-8 h-8 rounded-lg bg-[#ff7235]/12 border border-[#ff7235]/30 flex items-center justify-center">
                        <Component className="w-4 h-4 text-[#ff7235]" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-mono text-[#ff8547]">
                        {systemsPillar.focusArea}
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[#f2f5f1] tracking-tight mb-2.5">
                      {systemsPillar.title}
                    </h3>
                    <p className="text-sm text-[#adb3b7] leading-relaxed">
                      {systemsPillar.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {systemsPillar.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-[#08090a] border border-white/[0.08] text-[11px] font-mono text-[#e7ece5]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5">
                  <TokenBridgeCard />
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
