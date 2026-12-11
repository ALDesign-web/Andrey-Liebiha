"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Maximize2 } from "lucide-react";
import type { ProjectHeroVideo } from "@/types/portfolio";
import { BOOKIFY_GALLERY_SCREENS, type BookifyGalleryItem } from "./bookifyData";
import { StudioMonitorMockup } from "./StudioMonitorMockup";

interface BookifyEditorialFeedProps {
  heroVideo?: ProjectHeroVideo;
  onOpenLightbox: (index: number) => void;
}

interface FlowChapter {
  step: string;
  screenId: string;
  url: string;
  title: string;
  description: string;
  chips: string[];
  isFinal?: boolean;
}

const FLOW_CHAPTERS: FlowChapter[] = [
  {
    step: "01",
    screenId: "gallery-catalog",
    url: "bookify.com.ua/catalog/art-collections",
    title: "Curated Discovery",
    description:
      "Editorial 95/100 curator cards sit above clean arrival pricing and instant genre navigation.",
    chips: ["Curator score", "New arrivals", "Dual currency"],
  },
  {
    step: "02",
    screenId: "gallery-pdp",
    url: "bookify.com.ua/books/classics/joan-blaeu-atlas-maior",
    title: "Collector Immersion",
    description:
      "Full-color spread thumbnails pair with physical weight, format, and ISBN certainty beside the price.",
    chips: ["Spread gallery", "4.27 kg specs", "Tab switcher"],
  },
  {
    step: "03",
    screenId: "gallery-checkout",
    url: "bookify.com.ua/books/classics/joan-blaeu-atlas-maior#purchase",
    title: "Inline Express Checkout",
    description:
      "One tab click reveals three fields directly below the folio, trimming purchase time from 108s to 45s.",
    chips: ["3-field form", "Zero redirects", "45s completion"],
    isFinal: true,
  },
];

const MONOCHROME_SWATCHES = [
  { name: "Ink Black", hex: "#000000", bg: "#000000", lightText: true },
  { name: "Charcoal", hex: "#3C3C3C", bg: "#3C3C3C", lightText: true },
  { name: "Steel Gray", hex: "#888888", bg: "#888888", lightText: true },
  { name: "Archival Paper", hex: "#F0F0F0", bg: "#F0F0F0", lightText: false },
  { name: "Pure Surface", hex: "#FFFFFF", bg: "#FFFFFF", lightText: false, bordered: true },
];

const DESIGN_PRINCIPLES = [
  {
    index: "01",
    title: "Let the editions lead",
    note: "Monochrome chrome keeps full-color Taschen plates the undisputed hero.",
  },
  {
    index: "02",
    title: "Eliminate checkout detours",
    note: "Three inline fields replace a five-page cart and registration funnel.",
  },
  {
    index: "03",
    title: "Scale across two markets",
    note: "One architecture serves Kyiv UAH gifts and global USD collector folios.",
  },
];

const CURATED_COVER_PLATES = [
  {
    src: "/projects/bookify/figma-assets/771ab47fb43ff14aa8ec4283df30334674f165b7.png",
    alt: "Alfred Hitchcock Complete Films collector edition cover",
    label: "Hitchcock · 95/100",
    trimBottomShadow: false,
  },
  {
    src: "/projects/bookify/figma-assets/cb1ebd81305b085ea88b8b6109026481582a42ab.png",
    alt: "Helmut Newton Berlin Berlin monograph cover",
    label: "Helmut Newton · ₴ 470",
    trimBottomShadow: true,
  },
  {
    src: "/projects/bookify/figma-assets/38682e0d4f6b44d0aee6e630927707c929bb5b2b.png",
    alt: "David Bailey Eighties portrait archive cover",
    label: "David Bailey · ₴ 400",
    trimBottomShadow: true,
  },
  {
    src: "/projects/bookify/figma-assets/80fcf9151b6918d31292dc44b87e5118d73a319e.png",
    alt: "The New York Times Cultured Traveler clothbound edition cover",
    label: "Cultured Traveler · 95/100",
    trimBottomShadow: false,
  },
];

function getScreenById(id: string): { item: BookifyGalleryItem; index: number } {
  const index = BOOKIFY_GALLERY_SCREENS.findIndex((screen) => screen.id === id);
  const safeIndex = index >= 0 ? index : 0;
  return { item: BOOKIFY_GALLERY_SCREENS[safeIndex], index: safeIndex };
}

interface EditorialBrowserFrameProps {
  item: BookifyGalleryItem;
  url: string;
  onInspect: () => void;
  tone?: "dark" | "light";
}

/**
 * Clean minimal macOS browser window that trims the legacy dark screenshot chrome
 * from Bookify's 1600x1341 captures (74px top bar, 5-9px outer edges) so every screen
 * sits inside a unified light Kfin-grade window.
 */
function EditorialBrowserFrame({
  item,
  url,
  onInspect,
  tone = "dark",
}: EditorialBrowserFrameProps) {
  const frameShadow =
    tone === "dark"
      ? "shadow-[0_28px_70px_-16px_rgba(0,0,0,0.62)] ring-1 ring-white/12"
      : "shadow-[0_20px_55px_-20px_rgba(20,23,24,0.18)] ring-1 ring-black/[0.08]";

  return (
    <button
      type="button"
      onClick={onInspect}
      aria-label={`Inspect ${item.title} fullscreen`}
      className={`group block w-full text-left rounded-[16px] sm:rounded-[20px] overflow-hidden bg-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 cursor-pointer ${frameShadow}`}
    >
      {/* Unified minimal light macOS browser bar */}
      <div className="flex items-center justify-between gap-3 px-3.5 sm:px-4 h-9 bg-[#F7F7F7] border-b border-black/[0.07]">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D8DBD9]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D8DBD9]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D8DBD9]" />
        </div>

        <span className="text-[11px] font-mono text-[#6E7371] truncate max-w-[68%] px-3 py-0.5 rounded-full bg-white border border-black/[0.06]">
          {url}
        </span>

        <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.1em] text-[#6E7371] group-hover:text-[#141718] transition-colors shrink-0">
          <Maximize2 className="w-3 h-3" aria-hidden="true" />
          <span className="hidden sm:inline">Zoom</span>
        </span>
      </div>

      {/* Surgically trimmed 1584x1256 clean UI viewport (strips baked 74px dark header & outer 9px edge) */}
      <div className="relative w-full aspect-[1584/1256] overflow-hidden bg-white">
        <Image
          src={item.src}
          alt={item.title}
          width={item.width}
          height={item.height}
          unoptimized
          className="absolute -top-[6.05%] -left-[0.4%] w-[101.1%] max-w-none h-auto block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.012]"
        />
      </div>
    </button>
  );
}

/**
 * Seamless zero-gap vertical editorial storytelling feed inspired by Afterglow Studio's
 * Behance presentation grammar, grounded strictly in authentic Bookify assets and facts.
 */
export function BookifyEditorialFeed({
  heroVideo,
  onOpenLightbox,
}: BookifyEditorialFeedProps) {
  const spreadScreen = getScreenById("gallery-spread");
  const reviewsScreen = getScreenById("gallery-reviews");
  const actionScreen = getScreenById("gallery-action");
  const catalogScreen = getScreenById("gallery-catalog");

  return (
    <div
      className="rounded-[26px] sm:rounded-[34px] overflow-hidden border border-white/[0.11] shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
      aria-label="Bookify editorial showcase feed"
    >
      {/* ====================================================================
          PLATE 1: STUDIO MONITOR HERO (SILK OFF-WHITE)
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
              Category
            </p>
            <p className="font-medium text-[#141718] mt-1">Collector Book E-Commerce</p>
          </div>
          <div className="sm:text-center">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E7371]">
              Deliverables
            </p>
            <p className="font-medium text-[#141718] mt-1">
              Storefront · PDP · Express Checkout
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#6E7371]">
              Scope
            </p>
            <p className="font-medium text-[#141718] mt-1">UX/UI · Rebrand · Motion</p>
          </div>
        </div>

        {/* Asymmetric 2-column editorial headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pt-8 sm:pt-12 pb-10 sm:pb-14">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.035em] leading-[1.06] text-[#141718]">
              Tactile clarity
              <span className="block text-[#787D7B]">for collector editions.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm sm:text-base text-[#525755] leading-relaxed max-w-md lg:ml-auto">
              An editorial storefront built for heavyweight art folios, keeping imagery,
              physical specifications, and checkout inside one calm surface.
            </p>
          </div>
        </div>

        {/* Studio Display Mockup with Live Bookify Video Inside the Bezel */}
        <StudioMonitorMockup
          video={heroVideo}
          fallbackImageSrc={catalogScreen.item.src}
          fallbackAlt={catalogScreen.item.title}
          onInspectFallback={() => onOpenLightbox(catalogScreen.index)}
        />

        {/* Quiet corner credits */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 sm:pt-10 text-[11px] font-mono text-[#686D6B]">
          <span>bookify · Curated Art Book Flagship</span>
          <span>Production UI Reel · 1080p 60fps</span>
        </div>
      </div>

      {/* ====================================================================
          PLATE 2A: VISUAL SYSTEM SPECIMEN (PURE WHITE)
         ==================================================================== */}
      <div className="bg-[#FFFFFF] text-[#141718] px-6 sm:px-10 lg:px-14 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#6E7371] mb-2.5">
              Visual System
            </p>
            <h3 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.1] text-[#141718]">
              Typography & monochrome palette
            </h3>
          </div>
          <p className="lg:col-span-5 text-sm text-[#555A58] leading-relaxed lg:text-right">
            Neutral ink and paper surfaces step aside so full-color Taschen plates remain
            the only accent on screen.
          </p>
        </div>

        {/* Font Specimen + Scale Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10 sm:mb-12">
          {/* Giant specimen between hairline rules */}
          <div className="lg:col-span-7 relative">
            <div className="relative border-y border-black/[0.09] py-6 sm:py-8">
              <p className="text-6xl sm:text-7xl lg:text-[88px] font-semibold tracking-[-0.045em] leading-none text-[#141718]">
                Roboto
              </p>

              {/* Floating elevated weights card (Kfin Module 4 homage) */}
              <div className="mt-5 sm:mt-0 sm:absolute sm:top-4 sm:right-2 rounded-2xl bg-white border border-black/[0.08] shadow-[0_14px_34px_-12px_rgba(20,23,24,0.14)] px-4 py-3 text-xs">
                <p className="font-medium text-[#141718] mb-1.5">Weights</p>
                <div className="flex sm:flex-col gap-3 sm:gap-0.5 text-[#5E6361]">
                  <span className="font-normal">Regular 400</span>
                  <span className="font-medium">Medium 500</span>
                  <span className="font-bold text-[#141718]">Bold 700</span>
                </div>
              </div>
            </div>

            {/* Mono data pairing line */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-5 text-xs">
              <span className="sm:col-span-4 font-medium text-[#141718]">
                Source Code Pro
              </span>
              <span className="sm:col-span-8 font-mono text-[#5E6361] tracking-wide">
                95/100 · ₴ 470 · $260 · 24.7 x 37.5 cm · ISBN 978-3-8365-3803-9
              </span>
            </div>
          </div>

          {/* Right Scale Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#F7F6F4] border border-black/[0.06] p-6 space-y-4">
            <div className="flex items-baseline justify-between border-b border-black/[0.07] pb-3">
              <span className="text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-[#141718]">
                Headline
              </span>
              <span className="text-xs font-mono text-[#686D6B]">36px · Bold</span>
            </div>
            <div className="flex items-baseline justify-between border-b border-black/[0.07] pb-3">
              <span className="text-lg font-medium tracking-[-0.02em] text-[#141718]">
                Subheadline
              </span>
              <span className="text-xs font-mono text-[#686D6B]">24px · Medium</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-[#4F5452]">Body copy</span>
              <span className="text-xs font-mono text-[#686D6B]">14px · Regular</span>
            </div>
          </div>
        </div>

        {/* 5-step Monochrome Tonal Ramp */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {MONOCHROME_SWATCHES.map((swatch) => (
            <div
              key={swatch.hex}
              className={`rounded-2xl p-4 h-28 sm:h-32 flex flex-col justify-between ${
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
                  swatch.lightText ? "text-white/75" : "text-[#5C615F]"
                }`}
              >
                {swatch.hex}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ====================================================================
          PLATE 2B: WORDMARK CONSTRUCTION (ATMOSPHERIC CHARCOAL-SLATE BAND)
         ==================================================================== */}
      <div
        className="px-6 sm:px-10 lg:px-14 py-14 sm:py-20 text-[#F2F5F1]"
        style={{
          background:
            "linear-gradient(155deg, #252A2C 0%, #1B1F21 52%, #141718 100%)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9EA5A2] mb-2">
              Identity Mark
            </p>
            <h3 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#F2F5F1]">
              Wordmark geometry
            </h3>
          </div>
          <p className="lg:col-span-6 text-sm text-[#B7BEBB] leading-relaxed lg:text-right max-w-md lg:ml-auto">
            Compact lowercase letterforms anchored on an even baseline for sharp legibility
            from navigation headers to shipping labels.
          </p>
        </div>

        {/* Authentic Wordmark Construction Blueprint (from original Bookify grid SVG) */}
        <div className="relative rounded-2xl border border-white/[0.12] bg-white/[0.025] mb-8 overflow-hidden">
          {/* Margin labels anchored directly to the real construction coordinates */}
          <span
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute left-4 top-[35.75%] -translate-y-full pb-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-white/45"
          >
            Ascender
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute left-4 top-[64.18%] pt-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-white/45"
          >
            Descender
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute right-4 top-[41.96%] -translate-y-full pb-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-white/45"
          >
            x-height
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute right-4 top-[57.95%] pt-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-white/45"
          >
            Baseline
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute top-3 left-[50.27%] translate-x-2.5 text-[10px] font-mono uppercase tracking-[0.14em] text-white/45"
          >
            Axis 1:1
          </span>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/projects/bookify/figma-assets/wordmark-construction.svg"
            alt="Bookify geometric wordmark construction blueprint with vertical symmetry axes and typographic guides"
            width={564}
            height={212}
            className="w-full h-auto block select-none"
          />
        </div>

        {/* 4 Surface Applications */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-2xl bg-[#FFFFFF] h-28 sm:h-32 p-4 flex flex-col items-center justify-between">
            <div className="flex-1 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/bookify/figma-assets/3013-34.svg"
                alt="Bookify mark on pure white"
                className="h-5 sm:h-6 w-auto"
              />
            </div>
            <span className="text-[10px] font-mono text-[#686D6B]">Primary · Paper</span>
          </div>

          <div className="rounded-2xl bg-[#111315] border border-white/10 h-28 sm:h-32 p-4 flex flex-col items-center justify-between">
            <div className="flex-1 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/bookify/figma-assets/3013-34.svg"
                alt="Bookify inverse mark on obsidian"
                className="h-5 sm:h-6 w-auto brightness-0 invert"
              />
            </div>
            <span className="text-[10px] font-mono text-[#9EA5A2]">Inverse · Ink</span>
          </div>

          <div className="rounded-2xl bg-[#EAE9E5] h-28 sm:h-32 p-4 flex flex-col items-center justify-between">
            <div className="flex-1 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/bookify/figma-assets/3013-34.svg"
                alt="Bookify mark on archival stone"
                className="h-5 sm:h-6 w-auto"
              />
            </div>
            <span className="text-[10px] font-mono text-[#5C615F]">Muted · Stone</span>
          </div>

          <div className="relative rounded-2xl overflow-hidden h-28 sm:h-32 p-4 flex flex-col items-center justify-between">
            <Image
              src="/projects/bookify/figma-assets/4b1f8fe4da4b6a097895f9a0beedee789d3f7acd.png"
              alt="Atlas Maior archival background texture"
              fill
              unoptimized
              className="object-cover brightness-[0.45]"
            />
            <div className="relative z-10 flex-1 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/bookify/figma-assets/3013-34.svg"
                alt="Bookify mark over archival plate"
                className="h-5 sm:h-6 w-auto brightness-0 invert"
              />
            </div>
            <span className="relative z-10 text-[10px] font-mono text-white/85">
              On Photography
            </span>
          </div>
        </div>
      </div>

      {/* ====================================================================
          PLATE 3: THREE SCREENS, ONE DIRECT FLOW (DEEP STUDIO CHARCOAL)
         ==================================================================== */}
      <div
        className="px-6 sm:px-10 lg:px-14 py-16 sm:py-24 text-[#F2F5F1] border-t border-white/[0.06]"
        style={{
          background:
            "linear-gradient(180deg, #131618 0%, #191D20 50%, #111416 100%)",
        }}
      >
        {/* 2-Column Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 sm:pb-16 border-b border-white/[0.08]">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9EA5A2] mb-2.5">
              Key Screens
            </p>
            <h3 className="text-3xl sm:text-5xl font-medium tracking-[-0.035em] leading-[1.06] text-[#F2F5F1]">
              Three screens,
              <span className="block text-[#8C9390]">one direct flow</span>
            </h3>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#B5BCBA] leading-relaxed lg:text-right max-w-md lg:ml-auto">
            Each view picks up directly where the buyer left off, removing cart redirects
            and keeping collector context intact.
          </p>
        </div>

        {/* Vertical Stepper Narrative + Clean Light Browser Windows */}
        <div className="pt-12 sm:pt-16 space-y-16 sm:space-y-24">
          {FLOW_CHAPTERS.map((chapter, idx) => {
            const { item, index } = getScreenById(chapter.screenId);
            const hasConnector = idx < FLOW_CHAPTERS.length - 1;

            return (
              <div
                key={chapter.screenId}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                {/* Left Stepper Rail + Concise Story Copy */}
                <div className="lg:col-span-4 relative flex gap-5">
                  <div className="flex flex-col items-center shrink-0">
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-mono tabular-nums ${
                        chapter.isFinal
                          ? "bg-[#F2F5F1] text-[#111416] font-semibold"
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

                {/* Right Clean Browser Window */}
                <div className="lg:col-span-8">
                  <EditorialBrowserFrame
                    item={item}
                    url={chapter.url}
                    onInspect={() => onOpenLightbox(index)}
                    tone="dark"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
          PLATE 4: TACTILE SPREAD BREATHER + SOCIAL PROOF & CROSS-SELL (STONE)
         ==================================================================== */}
      <div className="bg-[#F5F4F2] text-[#141718] px-6 sm:px-10 lg:px-14 py-16 sm:py-24 space-y-14 sm:space-y-20">
        {/* Top Visual Breather: Macro Collector Spread */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8 sm:mb-10">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#686D6B] mb-2">
                Tactile Detail
              </p>
              <h3 className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#141718]">
                Physical confidence before purchase
              </h3>
            </div>
            <p className="lg:col-span-5 text-sm text-[#555A58] leading-relaxed lg:text-right">
              Close-up folio spreads replicate flipping a physical book in a gallery.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenLightbox(spreadScreen.index)}
            aria-label={`Inspect ${spreadScreen.item.title} fullscreen`}
            className="group block w-full text-left rounded-[20px] sm:rounded-[24px] overflow-hidden bg-white border border-black/[0.07] shadow-[0_24px_60px_-24px_rgba(20,23,24,0.18)] cursor-pointer"
          >
            <div className="relative w-full aspect-[1600/1080] sm:aspect-[16/9.6] overflow-hidden bg-white">
              <Image
                src={spreadScreen.item.src}
                alt={spreadScreen.item.title}
                width={spreadScreen.item.width}
                height={spreadScreen.item.height}
                unoptimized
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.018]"
              />
            </div>
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-white border-t border-black/[0.06]">
              <div>
                <p className="text-sm font-medium text-[#141718]">
                  {spreadScreen.item.title}
                </p>
                <p className="text-xs text-[#636866] mt-0.5">
                  {spreadScreen.item.caption}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#525755] group-hover:text-[#141718] shrink-0 transition-colors">
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Inspect spread</span>
              </span>
            </div>
          </button>
        </div>

        {/* Lower Asymmetric 7/5 Pair: Verified Reviews + Cross-Sell Bridge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: In-Context Reviews Screen */}
          <div className="lg:col-span-7 space-y-4">
            <EditorialBrowserFrame
              item={reviewsScreen.item}
              url="bookify.com.ua/books/classics/joan-blaeu-atlas-maior#reviews"
              onInspect={() => onOpenLightbox(reviewsScreen.index)}
              tone="light"
            />
            <div className="px-1">
              <p className="text-sm font-medium text-[#141718]">
                {reviewsScreen.item.title}
              </p>
              <p className="text-xs sm:text-sm text-[#5A5F5D] mt-1">
                {reviewsScreen.item.caption}
              </p>
            </div>
          </div>

          {/* Right 5 cols: Inline Action & Cross-Sell Callout Card */}
          <div className="lg:col-span-5 rounded-[20px] sm:rounded-[24px] bg-white border border-black/[0.07] shadow-[0_20px_50px_-24px_rgba(20,23,24,0.14)] p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#686D6B]">
                {actionScreen.item.category}
              </p>
              <p className="text-4xl sm:text-5xl font-medium tracking-[-0.04em] text-[#141718] tabular-nums mt-2">
                +28.5%
                <span className="text-base sm:text-lg font-normal text-[#686D6B] ml-2">
                  AOV lift
                </span>
              </p>
              <p className="text-sm text-[#555A58] leading-relaxed mt-3">
                {actionScreen.item.caption}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenLightbox(actionScreen.index)}
              aria-label={`Inspect ${actionScreen.item.title} fullscreen`}
              className="group block w-full text-left rounded-2xl overflow-hidden border border-black/[0.08] bg-[#FAF9F7] cursor-pointer"
            >
              <div className="p-2.5 bg-white">
                <Image
                  src={actionScreen.item.src}
                  alt={actionScreen.item.title}
                  width={actionScreen.item.width}
                  height={actionScreen.item.height}
                  unoptimized
                  className="w-full h-auto rounded-lg block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015]"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-black/[0.06] text-xs">
                <span className="font-medium text-[#141718]">
                  {actionScreen.item.title}
                </span>
                <Maximize2
                  className="w-3.5 h-3.5 text-[#686D6B] group-hover:text-[#141718] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* ====================================================================
          PLATE 5: 50/50 SPLIT CLOSER (CHARCOAL PRINCIPLES + ARCHIVAL COVERS)
         ==================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Half: Deep Charcoal Philosophy Ledger */}
        <div className="bg-[#131618] text-[#F2F5F1] px-6 sm:px-10 lg:px-12 py-14 sm:py-18 flex flex-col justify-between gap-12">
          <div>
            <div className="flex items-center justify-between gap-4 mb-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/bookify/figma-assets/3013-34.svg"
                alt="Bookify"
                className="h-5 w-auto brightness-0 invert"
              />
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E9592]">
                Design Principles
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.1] text-[#F2F5F1] max-w-md">
              Editorial restraint built to convert
            </h3>
            <p className="text-sm text-[#ADB4B1] leading-relaxed mt-3 max-w-md">
              Three structural rules unified the Kyiv storefront and the international
              Taschen collector flagship.
            </p>
          </div>

          <ul className="divide-y divide-white/[0.1] border-t border-white/[0.1]">
            {DESIGN_PRINCIPLES.map((principle) => (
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

        {/* Right Half: Warm Archival Paper + Real Collector Editions Collage */}
        <div className="bg-[#EAE9E5] text-[#141718] px-6 sm:px-10 lg:px-12 py-14 sm:py-18 flex flex-col justify-between gap-8">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 pb-2 sm:pb-6">
            {CURATED_COVER_PLATES.map((cover, i) => (
              <figure
                key={cover.src}
                className={i % 2 === 1 ? "sm:translate-y-5" : ""}
              >
                <div className="rounded-xl overflow-hidden bg-white shadow-[0_18px_40px_-14px_rgba(20,23,24,0.28)] ring-1 ring-black/[0.06] aspect-[3/4]">
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    width={600}
                    height={800}
                    unoptimized
                    className={`w-full h-full object-cover block ${
                      cover.trimBottomShadow ? "object-top scale-[1.09] origin-top" : ""
                    }`}
                  />
                </div>
                <figcaption className="text-[11px] font-mono text-[#525755] mt-2.5">
                  {cover.label}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="pt-4 sm:pt-6 border-t border-black/[0.08] flex items-center justify-between text-[11px] font-mono text-[#5C615F]">
            <span>Curated Taschen Archive</span>
            <span>UAH · USD Dual Storefront</span>
          </div>
        </div>
      </div>
    </div>
  );
}
