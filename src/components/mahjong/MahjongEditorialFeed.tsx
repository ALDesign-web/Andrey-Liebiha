"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Maximize2 } from "lucide-react";
import type { ProjectScreen } from "@/types/portfolio";
import { PBR_MATERIALS } from "./mahjongStoryData";

interface MahjongEditorialFeedProps {
  mockupItems: ProjectScreen[];
  screenItems: ProjectScreen[];
  slideItems: ProjectScreen[];
  onOpenLightbox: (groupOffset: number, index: number) => void;
}

const MAHJONG_PALETTE = [
  { name: "Aged Parchment", hex: "#E6D7BE", bg: "#E6D7BE", lightText: false },
  { name: "Carved Ivory", hex: "#F5EFE2", bg: "#F5EFE2", lightText: false, bordered: true },
  { name: "Imperial Jade", hex: "#10B981", bg: "#10B981", lightText: false },
  { name: "Amethyst VIP", hex: "#7C3AED", bg: "#7C3AED", lightText: true },
  { name: "Timber Dock", hex: "#5C4433", bg: "#5C4433", lightText: true },
  { name: "Volcanic Basalt", hex: "#121418", bg: "#121418", lightText: true },
];

const ERGONOMIC_SPECS = [
  { metric: "48px+", label: "Minimum touch target across all portrait triggers" },
  { metric: "Lower 35%", label: "Primary Play, Booster, and Recovery thumb arc" },
  { metric: "> 11:1", label: "Engraved glyph contrast against carved ivory body" },
];

const MAHJONG_PRINCIPLES = [
  {
    index: "01",
    title: "Thumb-first portrait ergonomics",
    note: "Every primary trigger anchors inside natural one-hand reach while top telemetry stays passive.",
  },
  {
    index: "02",
    title: "Material-coded action weight",
    note: "Emerald jade leads progression, warm ivory holds optional rewards, amethyst marks VIP exclusively.",
  },
  {
    index: "03",
    title: "Transparent fair-play monetization",
    note: "All 200 levels finish free with zero dark patterns and compliant inline renewal terms.",
  },
];

interface PortraitDeviceButtonProps {
  src: string;
  alt: string;
  label: string;
  variant?: "3d" | "flat";
  onClick: () => void;
  sizeClass?: string;
}

function PortraitDeviceButton({
  src,
  alt,
  label,
  variant = "3d",
  onClick,
  sizeClass = "w-[175px] sm:w-[205px]",
}: PortraitDeviceButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Inspect ${label} fullscreen`}
      className={`group flex flex-col items-center gap-3 text-center focus-visible:outline-none cursor-pointer ${sizeClass}`}
    >
      {variant === "3d" ? (
        <div className="relative w-full aspect-[9/19.2] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="220px"
            unoptimized
            className="object-contain drop-shadow-[0_24px_40px_rgba(12,14,18,0.42)]"
          />
        </div>
      ) : (
        <div className="isolate [transform:translateZ(0)] relative w-full aspect-[900/1956] rounded-[26px] overflow-hidden bg-[#0A0C0F] border border-white/[0.15] shadow-[0_24px_56px_-16px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="220px"
            unoptimized
            className="object-cover block"
          />
        </div>
      )}
      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-current opacity-70 group-hover:opacity-100 transition-opacity">
        <span>{label}</span>
        <Maximize2 className="w-3 h-3 shrink-0" aria-hidden="true" />
      </span>
    </button>
  );
}

/**
 * Seamless zero-gap vertical editorial showcase feed for Expedition Mahjong,
 * unifying 3D hardware mockups, flat portrait specs, PBR tile renders, and 4K deck boards.
 */
export function MahjongEditorialFeed({
  mockupItems,
  screenItems,
  slideItems,
  onOpenLightbox,
}: MahjongEditorialFeedProps) {
  const screenOffset = mockupItems.length;
  const slideOffset = mockupItems.length + screenItems.length;

  return (
    <div
      className="rounded-[26px] sm:rounded-[34px] overflow-hidden border border-white/[0.11] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
      aria-label="Expedition Mahjong editorial showcase feed"
    >
      {/* ====================================================================
          PLATE 1: SCULPTURAL MOBILE TRIPTYCH HERO (WARM SILK PARCHMENT)
         ==================================================================== */}
      <div
        className="relative px-6 sm:px-10 lg:px-14 pt-8 sm:pt-12 pb-10 sm:pb-14 text-[#141718]"
        style={{
          background:
            "radial-gradient(120% 80% at 18% 8%, #FFFFFF 0%, #F5F4F2 54%, #EAE7E0 100%)",
        }}
      >
        {/* Top 3-column metadata strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 sm:pb-8 border-b border-black/[0.08] text-xs">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E7371]">
              Release
            </p>
            <p className="font-medium text-[#141718] mt-1">
              Live on App Store &amp; Google Play
            </p>
          </div>
          <div className="sm:text-center">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E7371]">
              Production Scope
            </p>
            <p className="font-medium text-[#141718] mt-1">
              43+ Portrait Screens · 200 Levels
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E7371]">
              Craft
            </p>
            <p className="font-medium text-[#141718] mt-1">
              3D Spatial UI · 8 PBR Themes · Unity
            </p>
          </div>
        </div>

        {/* Asymmetric 2-column editorial headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pt-8 sm:pt-12 pb-10 sm:pb-14">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.035em] leading-[1.06] text-[#141718]">
              Tactile mobile play
              <span className="block text-[#787D7B]">carved from real stone.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm sm:text-base text-[#525755] leading-relaxed max-w-md lg:ml-auto">
              One-handed portrait architecture unifying sculpted bone tiles, calm
              progression loops, and transparent monetization across 200 levels.
            </p>
          </div>
        </div>

        {/* Sculptural 3-iPhone Studio Stage */}
        <div className="relative mx-auto max-w-[820px] pt-2 pb-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-4 h-20 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,23,24,0.16)_0%,transparent_72%)] blur-xl"
          />
          <div className="relative z-10 grid grid-cols-3 gap-3 sm:gap-8 items-end justify-items-center">
            <PortraitDeviceButton
              src="/projects/mahjong/mockups/01_home_hub_upright.webp"
              alt="Expedition Mahjong Home Hub 3D iPhone mockup"
              label="Home Hub"
              variant="3d"
              sizeClass="w-full max-w-[205px]"
              onClick={() => onOpenLightbox(0, 0)}
            />
            <div className="w-full max-w-[235px] -translate-y-2 sm:-translate-y-5">
              <PortraitDeviceButton
                src="/projects/mahjong/mockups/02_gameplay_board_front.webp"
                alt="Expedition Mahjong Core 3D Gameplay Board iPhone mockup"
                label="3D Core Board"
                variant="3d"
                sizeClass="w-full"
                onClick={() => onOpenLightbox(0, 1)}
              />
            </div>
            <PortraitDeviceButton
              src="/projects/mahjong/mockups/03_victory_upright.webp"
              alt="Expedition Mahjong Bonsai Victory 3D iPhone mockup"
              label="Victory Loop"
              variant="3d"
              sizeClass="w-full max-w-[205px]"
              onClick={() => onOpenLightbox(0, 2)}
            />
          </div>
        </div>

        {/* Quiet corner credits */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 sm:pt-10 text-[11px] font-mono text-[#686D6B]">
          <span>Expedition Mahjong · Vortex Lab s.r.o.</span>
          <span>Portrait 9:19.5 · iOS HIG &amp; Material 3</span>
        </div>
      </div>

      {/* ====================================================================
          PLATE 2A: MATERIAL & ERGONOMICS SYSTEM (PURE WHITE)
         ==================================================================== */}
      <div className="bg-[#FFFFFF] text-[#141718] px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E7371] mb-2.5">
              Tactile System
            </p>
            <h3 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.1] text-[#141718]">
              Physical palette &amp; thumb geometry
            </h3>
          </div>
          <p className="lg:col-span-5 text-sm text-[#555A58] leading-relaxed lg:text-right">
            Every shader finish maps directly to player intent so buttons feel legible by
            material alone before a single word is read.
          </p>
        </div>

        {/* 3 Ergonomic Pillars + Material Swatch Ramp */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {ERGONOMIC_SPECS.map((spec) => (
            <div
              key={spec.metric}
              className="rounded-2xl bg-[#F7F6F4] border border-black/[0.06] p-5 sm:p-6"
            >
              <p className="text-3xl sm:text-4xl font-medium tracking-[-0.035em] text-[#141718] tabular-nums">
                {spec.metric}
              </p>
              <p className="text-xs sm:text-sm text-[#555A58] leading-relaxed mt-2">
                {spec.label}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {MAHJONG_PALETTE.map((swatch) => (
            <div
              key={swatch.hex}
              className={`rounded-2xl p-4 h-26 sm:h-30 flex flex-col justify-between ${
                swatch.bordered ? "border border-black/[0.12]" : ""
              }`}
              style={{ backgroundColor: swatch.bg }}
            >
              <span
                className={`text-xs font-medium ${
                  swatch.lightText ? "text-white" : "text-[#141718]"
                }`}
              >
                {swatch.name}
              </span>
              <span
                className={`text-[11px] font-mono ${
                  swatch.lightText ? "text-white/75" : "text-[#4D5250]"
                }`}
              >
                {swatch.hex}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ====================================================================
          PLATE 2B: FULL-BLEED PBR MATERIAL BREATHER (VOLCANIC BASALT)
         ==================================================================== */}
      <div className="bg-[#0E1013] text-[#F2F5F1] px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8 sm:mb-10">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9EA5A2] mb-2">
              PBR Material Craft
            </p>
            <h3 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#F2F5F1]">
              Six finishes on volcanic slate
            </h3>
          </div>
          <p className="lg:col-span-6 text-sm text-[#B7BEBB] leading-relaxed lg:text-right max-w-md lg:ml-auto">
            Subsurface jade, knapped obsidian, crimson velvet, raw clay, veined onyx, and
            aged ivory calibrated for mobile GPU budgets.
          </p>
        </div>

        <div className="isolate [transform:translateZ(0)] relative w-full aspect-[1376/768] rounded-2xl overflow-hidden border border-white/[0.09] shadow-[0_28px_72px_-18px_rgba(0,0,0,0.8)]">
          <Image
            src="/projects/mahjong/art/pbr_atelier_macro_v3.webp"
            alt="Macro render of six sculpted 3D Expedition Mahjong PBR tiles resting on textured dark volcanic slate"
            width={1376}
            height={768}
            unoptimized
            className="w-full h-full object-cover block"
          />
        </div>
      </div>

      {/* ====================================================================
          PLATE 3: CORE PLAYER LOOPS (DEEP CHARCOAL 3-STEP WALKTHROUGH)
         ==================================================================== */}
      <div
        className="px-6 sm:px-10 lg:px-14 py-16 sm:py-24 text-[#F2F5F1] border-t border-white/[0.06]"
        style={{
          background:
            "linear-gradient(180deg, #121518 0%, #171B20 52%, #101316 100%)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 sm:pb-16 border-b border-white/[0.08]">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9EA5A2] mb-2.5">
              Core Mobile Flows
            </p>
            <h3 className="text-3xl sm:text-5xl font-medium tracking-[-0.035em] leading-[1.06] text-[#F2F5F1]">
              Three loops,
              <span className="block text-[#8C9390]">zero friction</span>
            </h3>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#B5BCBA] leading-relaxed lg:text-right max-w-md lg:ml-auto">
            Every portrait flow pairs sculpted 3D hardware presentation with its shipped
            flat UI specification.
          </p>
        </div>

        <div className="pt-12 sm:pt-16 space-y-16 sm:space-y-24">
          {/* Chapter 01: Entry & Core Gameplay */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 relative flex gap-5">
              <div className="flex flex-col items-center shrink-0">
                <span className="w-10 h-10 rounded-full border border-white/25 text-[#D8DEDB] bg-white/[0.03] flex items-center justify-center text-xs font-mono tabular-nums">
                  01
                </span>
                <span
                  aria-hidden="true"
                  className="hidden lg:block w-px flex-1 min-h-[120px] mt-3 bg-gradient-to-b from-white/25 via-white/10 to-transparent"
                />
              </div>
              <div className="pt-1">
                <h4 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#F2F5F1]">
                  Entry &amp; Core Board Loop
                </h4>
                <p className="text-sm text-[#B5BCBA] leading-relaxed mt-2.5">
                  Giant ivory Play pill launches the next level in under 0.8s, moving
                  straight into a clean 3D board anchored by a 5-slot timber dock.
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {["1-tap launch", "5-slot timber dock", "Passive top HUD"].map((chip) => (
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

            <div className="lg:col-span-7 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-6 sm:p-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-[#D8DEDB]">
              <PortraitDeviceButton
                src="/projects/mahjong/mockups/01_home_hub_upright.webp"
                alt="Home Hub 3D iPhone mockup"
                label="3D Home Hub"
                variant="3d"
                onClick={() => onOpenLightbox(0, 0)}
              />
              <PortraitDeviceButton
                src="/projects/mahjong/screens/02_gameplay_board.webp"
                alt="Core 3D tile board flat UI spec"
                label="Flat Board UI"
                variant="flat"
                onClick={() => onOpenLightbox(screenOffset, 1)}
              />
            </div>
          </div>

          {/* Chapter 02: Deadlock Recovery & Victory */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 relative flex gap-5">
              <div className="flex flex-col items-center shrink-0">
                <span className="w-10 h-10 rounded-full border border-white/25 text-[#D8DEDB] bg-white/[0.03] flex items-center justify-center text-xs font-mono tabular-nums">
                  02
                </span>
                <span
                  aria-hidden="true"
                  className="hidden lg:block w-px flex-1 min-h-[120px] mt-3 bg-gradient-to-b from-white/25 via-white/10 to-transparent"
                />
              </div>
              <div className="pt-1">
                <h4 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#F2F5F1]">
                  Recovery &amp; Victory Hierarchy
                </h4>
                <p className="text-sm text-[#B5BCBA] leading-relaxed mt-2.5">
                  Board-visible deadlock recovery sheets preserve match context, while
                  victory pairs a bonsai sanctuary with a carved jade Play trigger.
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {["Board-visible sheet", "Carved jade CTA", "Calm restart"].map((chip) => (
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

            <div className="lg:col-span-7 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-6 sm:p-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-[#D8DEDB]">
              <PortraitDeviceButton
                src="/projects/mahjong/screens/04_stuck_recovery.webp"
                alt="Low-friction deadlock recovery bottom sheet UI"
                label="Recovery Sheet"
                variant="flat"
                onClick={() => onOpenLightbox(screenOffset, 3)}
              />
              <PortraitDeviceButton
                src="/projects/mahjong/mockups/03_victory_upright.webp"
                alt="Victory celebration 3D iPhone mockup"
                label="3D Victory"
                variant="3d"
                onClick={() => onOpenLightbox(0, 2)}
              />
            </div>
          </div>

          {/* Chapter 03: Fair-Play Monetization */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 relative flex gap-5">
              <div className="flex flex-col items-center shrink-0">
                <span className="w-10 h-10 rounded-full bg-[#F2F5F1] text-[#101316] font-semibold flex items-center justify-center text-xs font-mono tabular-nums">
                  03
                </span>
              </div>
              <div className="pt-1">
                <h4 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#F2F5F1]">
                  Fair-Play Monetization
                </h4>
                <p className="text-sm text-[#B5BCBA] leading-relaxed mt-2.5">
                  Plain-language $4.99 No-Ads pass, HIG-compliant $1.99/mo Amethyst VIP
                  sheet, and voluntary 3-choice ceramic booster chests.
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {["$4.99 lifetime", "Amethyst VIP", "Opt-in chest"].map((chip) => (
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

            <div className="lg:col-span-7 rounded-2xl bg-white/[0.03] border border-white/[0.08] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-3 gap-6 justify-items-center text-[#D8DEDB]">
              <PortraitDeviceButton
                src="/projects/mahjong/mockups/05_no_ads_upright.webp"
                alt="Permanent No-Ads $4.99 paywall 3D mockup"
                label="No-Ads $4.99"
                variant="3d"
                sizeClass="w-[165px] sm:w-full max-w-[175px]"
                onClick={() => onOpenLightbox(0, 4)}
              />
              <PortraitDeviceButton
                src="/projects/mahjong/mockups/06_subscription_upright.webp"
                alt="VIP Subscription $1.99/mo 3D mockup"
                label="VIP $1.99/mo"
                variant="3d"
                sizeClass="w-[165px] sm:w-full max-w-[175px]"
                onClick={() => onOpenLightbox(0, 5)}
              />
              <PortraitDeviceButton
                src="/projects/mahjong/mockups/04_bonus_reward_upright.webp"
                alt="Rewarded Booster Chest 3D mockup"
                label="Booster Chest"
                variant="3d"
                sizeClass="w-[165px] sm:w-full max-w-[175px]"
                onClick={() => onOpenLightbox(0, 3)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          PLATE 4: CARE FLOWS & 4K PRESENTATION DECK HIGHLIGHTS (STONE)
         ==================================================================== */}
      <div className="bg-[#F5F4F2] text-[#141718] px-6 sm:px-10 lg:px-14 py-14 sm:py-20 space-y-14">
        {/* Top Row: Settings & Two-Step Sentiment Rating */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#686D6B]">
              Sensory Care &amp; Retention
            </p>
            <h3 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.1] text-[#141718]">
              Tactile toggles &amp; gentle rating sheets
            </h3>
            <p className="text-sm text-[#555A58] leading-relaxed">
              Independent 3D toggles separate SFX, haptics, and music alongside cloud sync,
              while a half-height sentiment sheet keeps active tiles visible above.
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              {["Independent SFX & Taptic", "Cloud sync", "Board-visible rating"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="px-3 py-1 rounded-full bg-white border border-black/[0.08] text-[11px] font-medium text-[#3F4442]"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white border border-black/[0.07] shadow-[0_20px_50px_-24px_rgba(20,23,24,0.14)] p-6 sm:p-8 flex flex-wrap items-center justify-center gap-8 sm:gap-12 text-[#525755]">
            <PortraitDeviceButton
              src="/projects/mahjong/mockups/07_settings_upright.webp"
              alt="Audio, haptics, and cloud sync settings 3D mockup"
              label="Sensory Settings"
              variant="3d"
              onClick={() => onOpenLightbox(0, 6)}
            />
            <PortraitDeviceButton
              src="/projects/mahjong/mockups/08_rate_us_upright.webp"
              alt="Two-step contextual rating bottom sheet 3D mockup"
              label="Rate-Us Sheet"
              variant="3d"
              onClick={() => onOpenLightbox(0, 7)}
            />
          </div>
        </div>

        {/* Bottom Row: Curated 4K Presentation Deck Boards + Quick Lightbox Access */}
        {slideItems.length > 0 && (
          <div className="pt-10 border-t border-black/[0.08] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#686D6B] mb-1.5">
                  4K Presentation Deck
                </p>
                <h4 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-[#141718]">
                  Widescreen case study boards ({slideItems.length} slides)
                </h4>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox(slideOffset, 0)}
                className="tm-press min-h-[40px] px-4 py-2 rounded-full bg-[#141718] hover:bg-[#262B2D] text-[#F2F5F1] text-xs font-mono inline-flex items-center gap-2 self-start sm:self-auto transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#ff7235]" aria-hidden="true" />
                Browse all {slideItems.length} slides in lightbox
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[
                { slideIdx: 1, label: "Slide 02 · Spatial Map & Core Gameplay" },
                { slideIdx: 4, label: "Slide 05 · Win Loops & Streak Protection" },
              ].map(({ slideIdx, label }) => {
                const slide = slideItems[slideIdx];
                if (!slide) return null;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => onOpenLightbox(slideOffset, slideIdx)}
                    aria-label={`Inspect ${slide.title} fullscreen`}
                    className="group isolate [transform:translateZ(0)] block w-full text-left rounded-2xl overflow-hidden bg-[#0A0C0F] border border-black/[0.09] shadow-[0_20px_48px_-20px_rgba(20,23,24,0.22)] cursor-pointer"
                  >
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0A0C0F]">
                      <Image
                        src={slide.src}
                        alt={slide.title}
                        width={1600}
                        height={900}
                        unoptimized
                        className="w-full h-full object-cover block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.018]"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 px-4 py-3 bg-white border-t border-black/[0.06] text-xs">
                      <span className="font-mono text-[#4A4F4D] truncate">{label}</span>
                      <Maximize2
                        className="w-3.5 h-3.5 text-[#686D6B] group-hover:text-[#141718] shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ====================================================================
          PLATE 5: 50/50 SPLIT CLOSER (CHARCOAL PRINCIPLES + 8 PBR TILES)
         ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Half: Deep Charcoal Mobile Craft Principles */}
        <div className="bg-[#131618] text-[#F2F5F1] px-6 sm:px-10 lg:px-12 py-12 sm:py-16 flex flex-col justify-center gap-10">
          <div>
            <div className="flex items-center justify-between gap-4 mb-8">
              <span className="text-sm font-semibold tracking-[0.06em] uppercase text-[#F2F5F1]">
                Expedition Mahjong
              </span>
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E9592]">
                Design Principles
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.1] text-[#F2F5F1] max-w-md">
              Physical craft meets mobile ergonomics
            </h3>
            <p className="text-sm text-[#ADB4B1] leading-relaxed mt-3 max-w-md">
              Three production rules carried tactile stone materiality across 43+ shipped
              iOS and Android screens.
            </p>
          </div>

          <ul className="divide-y divide-white/[0.1] border-y border-white/[0.1]">
            {MAHJONG_PRINCIPLES.map((principle) => (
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

        {/* Right Half: Warm Parchment + Strict Aligned 4x2 PBR Tile Specimen Grid */}
        <div className="bg-[#EAE9E5] text-[#141718] px-6 sm:px-10 lg:px-12 py-12 sm:py-16 flex flex-col justify-center gap-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
            {PBR_MATERIALS.map((mat) => (
              <figure key={mat.id} className="flex flex-col">
                <div className="isolate [transform:translateZ(0)] rounded-xl overflow-hidden bg-[#121418] border border-black/[0.08] shadow-[0_14px_30px_-14px_rgba(14,16,20,0.36)] aspect-[3/4] p-2.5 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    <Image
                      src={mat.tileSrc}
                      alt={mat.tileAlt}
                      fill
                      sizes="140px"
                      unoptimized
                      className="object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)]"
                    />
                  </div>
                </div>
                <figcaption className="text-[11px] font-mono text-[#4A4F4D] mt-2 truncate">
                  {mat.name}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="pt-4 border-t border-black/[0.08] flex items-center justify-between text-[11px] font-mono text-[#5C615F]">
            <span>8 Shipped PBR Material Suites</span>
            <span>Unity Mobile Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}
