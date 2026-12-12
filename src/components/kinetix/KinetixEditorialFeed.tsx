"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Maximize2 } from "lucide-react";
import type { ProjectHeroVideo, ProjectScreen } from "@/types/portfolio";
import { StudioMonitorMockup } from "@/components/bookify/StudioMonitorMockup";

interface KinetixEditorialFeedProps {
  heroVideo?: ProjectHeroVideo;
  screens: ProjectScreen[];
  onOpenLightbox: (screenIndex: number) => void;
}

interface KinetixChapter {
  step: string;
  screenIndex: number;
  url: string;
  title: string;
  description: string;
  chips: string[];
  width: number;
  height: number;
  trimBakedChrome?: boolean;
  isFinal?: boolean;
}

const KINETIX_CHAPTERS: KinetixChapter[] = [
  {
    step: "01",
    screenIndex: 0,
    url: "app.kinetix.studio/workspace/telemetry",
    title: "Creator Telemetry Workbench",
    description:
      "Three-pane workspace balancing cross-channel reach KPIs, dual-series area curves, and channel attribution without visual glare.",
    chips: ["3-pane IA", "Dual area curves", "Attribution rail"],
    width: 1600,
    height: 1160,
    trimBakedChrome: true,
  },
  {
    step: "02",
    screenIndex: 1,
    url: "app.kinetix.studio/pipelines/routing-graph",
    title: "Multi-Channel Routing Graph",
    description:
      "Event-driven node topology visualizing how content briefs transform into scheduled assets across six publishing endpoints.",
    chips: ["Input triggers", "Central router", "6 endpoints"],
    width: 1600,
    height: 907,
  },
  {
    step: "03",
    screenIndex: 2,
    url: "app.kinetix.studio/design-system/bento-tokens",
    title: "Modular Feature Bento Tokens",
    description:
      "Asymmetric feature primitives governed by an 8pt baseline, hairline borders, and disciplined state emphasis.",
    chips: ["8pt grid", "14px radius", "State tokens"],
    width: 1600,
    height: 952,
    isFinal: true,
  },
];

const KINETIX_SWATCHES = [
  { name: "Stage", hex: "#07080A", bg: "#07080A", lightText: true },
  { name: "Base", hex: "#0E1015", bg: "#0E1015", lightText: true },
  { name: "Elevated", hex: "#12141A", bg: "#12141A", lightText: true },
  { name: "Signal", hex: "#FF7235", bg: "#FF7235", lightText: false },
  { name: "Velocity", hex: "#10B981", bg: "#10B981", lightText: false },
  { name: "Routing", hex: "#8B5CF6", bg: "#8B5CF6", lightText: true },
];

const SURFACE_TIERS = [
  {
    level: "Tier 00",
    token: "surface.stage",
    hex: "#07080A",
    note: "Canvas backdrop & chrome gutter",
    bg: "#07080A",
  },
  {
    level: "Tier 01",
    token: "surface.base",
    hex: "#0E1015",
    note: "Primary navigation rail & chart frame",
    bg: "#0E1015",
  },
  {
    level: "Tier 02",
    token: "surface.elevated",
    hex: "#12141A",
    note: "KPI cards, attribution rows & bento modules",
    bg: "#12141A",
  },
];

const STUDY_PRINCIPLES = [
  {
    index: "01",
    title: "Neutral elevation over neon glare",
    note: "Subtle 8.5% hairline borders separate multi-pane density without competing gradients.",
  },
  {
    index: "02",
    title: "Semantic signal discipline",
    note: "Orange tracks primary velocity, emerald confirms cohort lift, violet isolates automated actions.",
  },
  {
    index: "03",
    title: "Predictable 8pt module density",
    note: "Locked 14px corner geometry and tabular numerals keep dashboards calm across resolutions.",
  },
];

const STUDY_LEDGER = [
  { label: "Classification", value: "Non-Production Concept Study" },
  { label: "Layout System", value: "3-Pane Telemetry + Bento Grid" },
  { label: "Spatial Grid", value: "8pt Baseline · 14px Radius Lock" },
  { label: "Contrast Target", value: "WCAG AAA 14.2:1 Primary Ink" },
  { label: "Motion Deliverable", value: "1080p 60fps Remotion UI Reel" },
];

function KinetixEmblem({ size = "sm" }: { size?: "sm" | "lg" }) {
  const boxClass = size === "lg" ? "w-11 h-11 rounded-xl" : "w-7 h-7 rounded-lg";
  const svgSize = size === "lg" ? 20 : 14;
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`${boxClass} inline-flex items-center justify-center bg-[#ff7235]/12 border border-[#ff7235]/45`}
        aria-hidden="true"
      >
        <svg width={svgSize} height={svgSize} viewBox="0 0 24 24" fill="none">
          <rect
            x="12"
            y="3.5"
            width="12"
            height="12"
            rx="2"
            transform="rotate(45 12 3.5)"
            stroke="#ff7235"
            strokeWidth="2.4"
          />
        </svg>
      </span>
      <span className="inline-flex items-center gap-2">
        <span
          className={`${
            size === "lg" ? "text-xl sm:text-2xl" : "text-sm sm:text-base"
          } font-semibold tracking-[-0.03em] text-[#F2F5F1]`}
        >
          Kinetix
        </span>
        <span className="px-1.5 py-0.5 rounded bg-[#ff7235]/15 border border-[#ff7235]/30 text-[10px] font-mono uppercase tracking-[0.14em] text-[#ff8547]">
          Studio
        </span>
      </span>
    </span>
  );
}

interface KinetixSurfaceFrameProps {
  src: string;
  alt: string;
  url: string;
  width: number;
  height: number;
  trimBakedChrome?: boolean;
  elevation?: "dark" | "light";
  onInspect: () => void;
}

/**
 * Single-radius dark studio window for Kinetix UI captures.
 * Uses Safari-safe GPU clipping (`isolate [transform:translateZ(0)]`) and optionally trims
 * the 62px baked macOS chrome bar on `crop_analytics.webp` so zero double corners occur.
 */
function KinetixSurfaceFrame({
  src,
  alt,
  url,
  width,
  height,
  trimBakedChrome = false,
  elevation = "dark",
  onInspect,
}: KinetixSurfaceFrameProps) {
  const shadowClasses =
    elevation === "dark"
      ? "shadow-[0_28px_72px_-18px_rgba(0,0,0,0.78)]"
      : "shadow-[0_24px_60px_-20px_rgba(14,16,21,0.28)]";

  return (
    <button
      type="button"
      onClick={onInspect}
      aria-label={`Inspect ${alt} fullscreen`}
      className={`group isolate [transform:translateZ(0)] block w-full text-left rounded-2xl overflow-hidden bg-[#090B0E] border border-white/[0.11] hover:border-[#ff7235]/45 transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 cursor-pointer ${shadowClasses}`}
    >
      {/* Single unified obsidian window chrome */}
      <div className="flex items-center justify-between gap-3 px-3.5 sm:px-4 h-9 bg-[#12141A] border-b border-white/[0.08]">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.16]" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.16]" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.16]" />
        </div>

        <span className="text-[11px] font-mono text-[#9CA3AF] truncate max-w-[66%] px-3 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.07]">
          {url}
        </span>

        <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.1em] text-[#9CA3AF] group-hover:text-[#ff8547] transition-colors shrink-0">
          <Maximize2 className="w-3 h-3" aria-hidden="true" />
          <span className="hidden sm:inline">Zoom</span>
        </span>
      </div>

      {/* Crisp UI surface flush inside single outer radius */}
      {trimBakedChrome ? (
        <div className="relative w-full aspect-[1594/1090] overflow-hidden bg-[#07080A]">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            unoptimized
            className="absolute -top-[6.0%] -left-[0.2%] w-[100.4%] max-w-none h-auto block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.012]"
          />
        </div>
      ) : (
        <div
          className="relative w-full overflow-hidden bg-[#090B0E]"
          style={{ aspectRatio: `${width} / ${height}` }}
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            unoptimized
            className="w-full h-full object-cover block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.012]"
          />
        </div>
      )}
    </button>
  );
}

/**
 * Seamless zero-gap vertical editorial showcase feed for Kinetix AI Studio,
 * pairing Bookify's Behance presentation grammar with Kinetix's authentic obsidian tokens.
 */
export function KinetixEditorialFeed({
  heroVideo,
  screens,
  onOpenLightbox,
}: KinetixEditorialFeedProps) {
  const analyticsScreen = screens[0];
  const aiStudioScreen = screens[3];

  return (
    <div
      className="rounded-[26px] sm:rounded-[34px] overflow-hidden border border-white/[0.11] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
      aria-label="Kinetix AI Studio editorial showcase feed"
    >
      {/* ====================================================================
          PLATE 1: STUDIO MONITOR HERO (LUMINOUS SILK OFF-WHITE)
         ==================================================================== */}
      <div
        className="relative px-6 sm:px-10 lg:px-14 pt-8 sm:pt-12 pb-10 sm:pb-14 text-[#141718]"
        style={{
          background:
            "radial-gradient(120% 80% at 15% 8%, #FFFFFF 0%, #F5F4F2 52%, #EAE9E5 100%)",
        }}
      >
        {/* Top 3-column metadata strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 sm:pb-8 border-b border-black/[0.08] text-xs">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E7371]">
              Classification
            </p>
            <p className="font-medium text-[#141718] mt-1">Conceptual UI Study</p>
          </div>
          <div className="sm:text-center">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E7371]">
              System Grid
            </p>
            <p className="font-medium text-[#141718] mt-1">
              8pt Baseline · Obsidian Surface Tokens
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E7371]">
              Scope
            </p>
            <p className="font-medium text-[#141718] mt-1">Telemetry UI · IA · Motion</p>
          </div>
        </div>

        {/* Asymmetric 2-column editorial headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pt-8 sm:pt-12 pb-10 sm:pb-14">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.035em] leading-[1.06] text-[#141718]">
              Calm telemetry
              <span className="block text-[#787D7B]">for creator studios.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm sm:text-base text-[#525755] leading-relaxed max-w-md lg:ml-auto">
              A self-directed dark-mode interface study balancing multi-pane analytics,
              event routing, and modular bento tokens on low-glare surfaces.
            </p>
          </div>
        </div>

        {/* Shared Studio Display Mockup housing live Kinetix Remotion Reel */}
        <StudioMonitorMockup
          video={heroVideo}
          fallbackImageSrc={analyticsScreen?.src ?? "/projects/kinetix/crop_analytics.webp"}
          fallbackAlt={analyticsScreen?.title ?? "Kinetix AI Studio Telemetry Workbench"}
          onInspectFallback={() => onOpenLightbox(0)}
        />

        {/* Quiet corner credits */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 sm:pt-10 text-[11px] font-mono text-[#686D6B]">
          <span>Kinetix AI Studio · Conceptual Systems Exploration</span>
          <span>Remotion UI Reel · 1080p 60fps</span>
        </div>
      </div>

      {/* ====================================================================
          PLATE 2A: VISUAL SYSTEM SPECIMEN (PURE WHITE)
         ==================================================================== */}
      <div className="bg-[#FFFFFF] text-[#141718] px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E7371] mb-2.5">
              Design Tokens
            </p>
            <h3 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.1] text-[#141718]">
              Typography &amp; signal palette
            </h3>
          </div>
          <p className="lg:col-span-5 text-sm text-[#555A58] leading-relaxed lg:text-right">
            Three neutral dark steps carry the workspace while semantic accents reserve
            attention strictly for live telemetry and automated actions.
          </p>
        </div>

        {/* Font Specimen + Telemetry Scale Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10 sm:mb-12">
          <div className="lg:col-span-7 relative">
            <div className="relative border-y border-black/[0.09] py-6 sm:py-8">
              <p className="text-6xl sm:text-7xl lg:text-[88px] font-semibold tracking-[-0.045em] leading-none text-[#141718]">
                Inter
              </p>

              {/* Elevated weights specimen card */}
              <div className="mt-5 sm:mt-0 sm:absolute sm:top-4 sm:right-2 rounded-2xl bg-white border border-black/[0.08] shadow-[0_14px_34px_-12px_rgba(20,23,24,0.14)] px-4 py-3 text-xs">
                <p className="font-medium text-[#141718] mb-1.5">Weights</p>
                <div className="flex sm:flex-col gap-3 sm:gap-0.5 text-[#5E6361]">
                  <span className="font-normal">Regular 400</span>
                  <span className="font-medium">Medium 500</span>
                  <span className="font-semibold text-[#141718]">SemiBold 600</span>
                </div>
              </div>
            </div>

            {/* Mono data pairing line */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-5 text-xs">
              <span className="sm:col-span-4 font-medium text-[#141718]">
                JetBrains Mono
              </span>
              <span className="sm:col-span-8 font-mono text-[#5E6361] tracking-wide tabular-nums">
                3.18M · 6.8% · +24.6% CTR · 1,240 · 8pt Grid
              </span>
            </div>
          </div>

          {/* Right Scale Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#F7F6F4] border border-black/[0.06] p-6 space-y-4">
            <div className="flex items-baseline justify-between border-b border-black/[0.07] pb-3">
              <span className="text-2xl sm:text-3xl font-semibold font-mono tracking-[-0.03em] text-[#141718] tabular-nums">
                3.18M
              </span>
              <span className="text-xs font-mono text-[#686D6B]">KPI · 32px Mono</span>
            </div>
            <div className="flex items-baseline justify-between border-b border-black/[0.07] pb-3">
              <span className="text-lg font-semibold tracking-[-0.02em] text-[#141718]">
                Performance Overview
              </span>
              <span className="text-xs font-mono text-[#686D6B]">Panel · 18px</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-mono text-[#4F5452]">+24.6% vs 30d</span>
              <span className="text-xs font-mono text-[#686D6B]">Delta · 12px</span>
            </div>
          </div>
        </div>

        {/* 6-Step Authentic Kinetix Token Ramp */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {KINETIX_SWATCHES.map((swatch) => (
            <div
              key={swatch.hex}
              className="rounded-2xl p-4 h-26 sm:h-30 flex flex-col justify-between"
              style={{ backgroundColor: swatch.bg }}
            >
              <span
                className={`text-xs font-medium ${
                  swatch.lightText ? "text-white" : "text-[#08090A]"
                }`}
              >
                {swatch.name}
              </span>
              <span
                className={`text-[11px] font-mono ${
                  swatch.lightText ? "text-white/75" : "text-[#08090A]/80"
                }`}
              >
                {swatch.hex}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ====================================================================
          PLATE 2B: EMBLEM & SURFACE ELEVATION TIERS (DEEP CHARCOAL BAND)
         ==================================================================== */}
      <div
        className="px-6 sm:px-10 lg:px-14 py-14 sm:py-20 text-[#F2F5F1]"
        style={{
          background:
            "linear-gradient(155deg, #171A21 0%, #101217 54%, #0B0D10 100%)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9EA5A2] mb-2">
              Surface Architecture
            </p>
            <h3 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#F2F5F1]">
              Emblem &amp; obsidian elevation tiers
            </h3>
          </div>
          <p className="lg:col-span-6 text-sm text-[#B7BEBB] leading-relaxed lg:text-right max-w-md lg:ml-auto">
            Consistent 8.5% hairline borders and 14px radius lock separate panels cleanly
            at AAA 14.2:1 primary ink contrast.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 5 cols: Geometric Emblem Blueprint */}
          <div className="lg:col-span-5 relative rounded-2xl border border-dashed border-white/[0.16] bg-[#090B0E]/80 p-8 sm:p-10 flex flex-col justify-between gap-8 overflow-hidden">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-white/45">
              <span>45deg Geometric Mark</span>
              <span>8pt Module</span>
            </div>

            <div className="py-6 flex items-center justify-center">
              <div className="rounded-2xl border border-dashed border-white/20 px-8 py-6 bg-white/[0.02]">
                <KinetixEmblem size="lg" />
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-[#9EA5A2] pt-3 border-t border-white/[0.08]">
              <span>radius.lock: 14px</span>
              <span>wcag: AAA 14.2:1</span>
            </div>
          </div>

          {/* Right 7 cols: 3-Tier Surface Elevation Stack */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-3">
            {SURFACE_TIERS.map((tier) => (
              <div
                key={tier.token}
                className="flex-1 rounded-2xl border border-white/[0.09] px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{ backgroundColor: tier.bg }}
              >
                <div className="flex items-center gap-4">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#ff8547] shrink-0">
                    {tier.level}
                  </span>
                  <div>
                    <p className="text-sm font-mono font-medium text-[#F2F5F1]">
                      {tier.token}
                    </p>
                    <p className="text-xs text-[#A3AAA7] mt-0.5">{tier.note}</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-[#D5DCDA] px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] w-fit tabular-nums">
                  {tier.hex}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ====================================================================
          PLATE 3: THREE CORE SURFACES (DEEP OBSIDIAN STEPPER WALKTHROUGH)
         ==================================================================== */}
      <div
        className="px-6 sm:px-10 lg:px-14 py-16 sm:py-24 text-[#F2F5F1] border-t border-white/[0.06]"
        style={{
          background:
            "linear-gradient(180deg, #090B0E 0%, #101319 52%, #0A0C0F 100%)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 sm:pb-16 border-b border-white/[0.08]">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9EA5A2] mb-2.5">
              Interface Architecture
            </p>
            <h3 className="text-3xl sm:text-5xl font-medium tracking-[-0.035em] leading-[1.06] text-[#F2F5F1]">
              Three surfaces,
              <span className="block text-[#8C9390]">one calm hierarchy</span>
            </h3>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#B5BCBA] leading-relaxed lg:text-right max-w-md lg:ml-auto">
            Telemetry monitoring, event-driven routing, and modular bento primitives share
            the same spacing cadence and border discipline.
          </p>
        </div>

        {/* Vertical Stepper Narrative + Clean Obsidian Windows */}
        <div className="pt-12 sm:pt-16 space-y-16 sm:space-y-24">
          {KINETIX_CHAPTERS.map((chapter, idx) => {
            const screen = screens[chapter.screenIndex];
            if (!screen) return null;
            const hasConnector = idx < KINETIX_CHAPTERS.length - 1;

            return (
              <div
                key={screen.src}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                {/* Left Stepper Rail + Concise Story Copy */}
                <div className="lg:col-span-4 relative flex gap-5">
                  <div className="flex flex-col items-center shrink-0">
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-mono tabular-nums ${
                        chapter.isFinal
                          ? "bg-[#F2F5F1] text-[#0A0C0F] font-semibold"
                          : "border border-white/25 text-[#D8DEDB] bg-white/[0.03]"
                      }`}
                    >
                      {chapter.step}
                    </span>
                    {hasConnector && (
                      <span
                        aria-hidden="true"
                        className="hidden lg:block w-px flex-1 min-h-[120px] mt-3 bg-gradient-to-b from-white/25 via-white/10 to-transparent"
                      />
                    )}
                  </div>

                  <div className="pt-1">
                    <h4 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#F2F5F1]">
                      {chapter.title}
                    </h4>
                    <p className="text-sm text-[#B5BCBA] leading-relaxed mt-2.5">
                      {chapter.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-5">
                      {chapter.chips.map((chip) => (
                        <span
                          key={chip}
                          className="px-3 py-1 rounded-full bg-white/[0.07] border border-white/[0.12] text-[11px] font-medium text-[#E5EAE8]"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Clean Obsidian Window */}
                <div className="lg:col-span-8">
                  <KinetixSurfaceFrame
                    src={screen.src}
                    alt={screen.title}
                    url={chapter.url}
                    width={chapter.width}
                    height={chapter.height}
                    trimBakedChrome={chapter.trimBakedChrome}
                    elevation="dark"
                    onInspect={() => onOpenLightbox(chapter.screenIndex)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
          PLATE 4: PANORAMIC MICRO-PATTERNS (ARCHIVAL LIGHT BREATHER)
         ==================================================================== */}
      {aiStudioScreen && (
        <div className="bg-[#F5F4F2] text-[#141718] px-6 sm:px-10 lg:px-14 py-14 sm:py-20 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#686D6B] mb-2">
                UI Micro-Patterns
              </p>
              <h3 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#141718]">
                Visual synthesis &amp; topic clustering
              </h3>
            </div>
            <p className="lg:col-span-5 text-sm text-[#555A58] leading-relaxed lg:text-right">
              Full panoramic framing preserves the compact story-frame generator and
              reach-weighted tag matrix without cropping.
            </p>
          </div>

          <KinetixSurfaceFrame
            src={aiStudioScreen.src}
            alt={aiStudioScreen.title}
            url="app.kinetix.studio/modules/synthesis-clustering"
            width={1600}
            height={595}
            elevation="light"
            onInspect={() => onOpenLightbox(3)}
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#555A58]">
            <span>{aiStudioScreen.caption}</span>
            <span className="font-mono text-[11px] text-[#686D6B] shrink-0">
              1600 x 595 Native Panoramic Crop
            </span>
          </div>
        </div>
      )}

      {/* ====================================================================
          PLATE 5: 50/50 SPLIT CLOSER (OBSIDIAN PRINCIPLES + STUDY LEDGER)
         ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Half: Deep Obsidian System Principles */}
        <div className="bg-[#0E1015] text-[#F2F5F1] px-6 sm:px-10 lg:px-12 py-12 sm:py-16 flex flex-col justify-center gap-10">
          <div>
            <div className="flex items-center justify-between gap-4 mb-8">
              <KinetixEmblem size="sm" />
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E9592]">
                Study Principles
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.1] text-[#F2F5F1] max-w-md">
              Restraint over decorative chrome
            </h3>
            <p className="text-sm text-[#ADB4B1] leading-relaxed mt-3 max-w-md">
              Three token rules kept high-density telemetry panels calm, scannable, and
              predictable across every module.
            </p>
          </div>

          <ul className="divide-y divide-white/[0.1] border-y border-white/[0.1]">
            {STUDY_PRINCIPLES.map((principle) => (
              <li
                key={principle.index}
                className="py-4 sm:py-5 flex items-start justify-between gap-4"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-xs font-mono text-[#7E8582] tabular-nums shrink-0">
                    {principle.index}
                  </span>
                  <div>
                    <p className="text-sm sm:text-base font-medium text-[#F2F5F1]">
                      {principle.title}
                    </p>
                    <p className="text-xs sm:text-sm text-[#A5ACA9] mt-0.5">
                      {principle.note}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-[#7E8582] shrink-0 mt-1"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        </div>

        {/* Right Half: Warm Archival Paper + Structured Conceptual Study Spec Card */}
        <div className="bg-[#EAE9E5] text-[#141718] px-6 sm:px-10 lg:px-12 py-12 sm:py-16 flex flex-col justify-center">
          <div className="rounded-2xl bg-white border border-black/[0.07] shadow-[0_20px_50px_-24px_rgba(14,16,21,0.16)] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-black/[0.08]">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#686D6B]">
                  Study Summary
                </p>
                <h4 className="text-xl font-medium tracking-[-0.02em] text-[#141718] mt-1">
                  Kinetix AI Studio Specs
                </h4>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#F4F3F0] border border-black/[0.08] text-[11px] font-mono text-[#525755] shrink-0">
                2024 Study
              </span>
            </div>

            <dl className="divide-y divide-black/[0.07]">
              {STUDY_LEDGER.map((row) => (
                <div
                  key={row.label}
                  className="py-3.5 flex items-baseline justify-between gap-4 text-xs sm:text-sm"
                >
                  <dt className="font-mono text-[#686D6B]">{row.label}</dt>
                  <dd className="font-medium text-[#141718] text-right">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-[#686D6B]">
              <span>Self-Directed Systems Practice</span>
              <span>Figma Variables · Remotion</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
