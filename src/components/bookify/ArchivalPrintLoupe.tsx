"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import {
  ARCHIVAL_PLATES,
  ARCHIVAL_HOTSPOTS,
  type ArchivalHotspot,
  type ArchivalPlateId,
} from "./bookifyData";

const ZOOM_FACTOR = 2.0;
const LOUPE_SIZE = 184;
const SPRING_LENS = { stiffness: 300, damping: 28, mass: 0.5 };

export function ArchivalPrintLoupe() {
  const shouldReduceMotion = useReducedMotion();
  const plateRef = useRef<HTMLDivElement>(null);

  const [activePlateId, setActivePlateId] = useState<ArchivalPlateId>("frontispiece");
  const [plateDims, setPlateDims] = useState({ width: 580, height: 414 });
  const [isPointerInside, setIsPointerInside] = useState(false);
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [coords, setCoords] = useState({ xPercent: 25, yPercent: 40 });

  const activePlate =
    ARCHIVAL_PLATES.find((p) => p.id === activePlateId) ?? ARCHIVAL_PLATES[0];

  const rawX = useMotionValue((25 / 100) * 580);
  const rawY = useMotionValue((40 / 100) * 414);
  const smoothX = useSpring(rawX, SPRING_LENS);
  const smoothY = useSpring(rawY, SPRING_LENS);

  const lensTranslateX = useTransform(smoothX, (v) => v - LOUPE_SIZE / 2);
  const lensTranslateY = useTransform(smoothY, (v) => v - LOUPE_SIZE / 2);

  const moveLensMotion = useCallback(
    (xPct: number, yPct: number, width: number, height: number, snap: boolean) => {
      const px = (xPct / 100) * width;
      const py = (yPct / 100) * height;
      if (snap || shouldReduceMotion) {
        rawX.jump(px);
        rawY.jump(py);
        smoothX.jump(px);
        smoothY.jump(py);
      } else {
        rawX.set(px);
        rawY.set(py);
      }
    },
    [rawX, rawY, smoothX, smoothY, shouldReduceMotion]
  );

  // Measure the exact visible book artwork box (works identically for landscape spreads & portrait cover)
  useEffect(() => {
    const el = plateRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setPlateDims({ width: rect.width, height: rect.height });
      }
    };

    measure();
    const rafId = window.requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [activePlateId]);

  // Sync external Framer MotionValues (no React setState) when plate dimensions update after switching plates
  useEffect(() => {
    if (!activePresetId) return;
    const preset = ARCHIVAL_HOTSPOTS.find((h) => h.id === activePresetId);
    if (!preset || preset.plateId !== activePlateId) return;
    moveLensMotion(preset.xPercent, preset.yPercent, plateDims.width, plateDims.height, false);
  }, [activePresetId, activePlateId, plateDims.width, plateDims.height, moveLensMotion]);

  const handleSelectPlate = (plateId: ArchivalPlateId) => {
    if (plateId === activePlateId) return;
    setActivePlateId(plateId);
    setActivePresetId(null);
    setIsPointerInside(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const xPct = Math.max(4, Math.min(96, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(4, Math.min(96, ((e.clientY - rect.top) / rect.height) * 100));
    const firstReveal = !isPointerInside && activePresetId === null;
    setPlateDims({ width: rect.width, height: rect.height });
    setActivePresetId(null);
    setIsPointerInside(true);
    setCoords({ xPercent: xPct, yPercent: yPct });
    moveLensMotion(xPct, yPct, rect.width, rect.height, firstReveal);
  };

  const handlePointerLeave = () => {
    setIsPointerInside(false);
  };

  const handleSelectPreset = (hotspot: ArchivalHotspot) => {
    if (activePresetId === hotspot.id) {
      setActivePresetId(null);
      return;
    }

    const switchingPlate = hotspot.plateId !== activePlateId;
    if (switchingPlate) {
      setActivePlateId(hotspot.plateId);
    }

    setActivePresetId(hotspot.id);
    setCoords({ xPercent: hotspot.xPercent, yPercent: hotspot.yPercent });

    if (!switchingPlate) {
      const rect = plateRef.current?.getBoundingClientRect();
      const w = rect?.width || plateDims.width;
      const h = rect?.height || plateDims.height;
      if (rect?.width && rect?.height) {
        setPlateDims({ width: w, height: h });
      }
      const firstReveal = !isPointerInside && activePresetId === null;
      moveLensMotion(hotspot.xPercent, hotspot.yPercent, w, h, firstReveal);
    }
  };

  const showLoupe = isPointerInside || activePresetId !== null;
  const activePreset = ARCHIVAL_HOTSPOTS.find((h) => h.id === activePresetId);

  const pxX = (coords.xPercent / 100) * plateDims.width;
  const pxY = (coords.yPercent / 100) * plateDims.height;
  const bgOffsetX = LOUPE_SIZE / 2 - pxX * ZOOM_FACTOR;
  const bgOffsetY = LOUPE_SIZE / 2 - pxY * ZOOM_FACTOR;

  return (
    <div className="rounded-2xl bg-[#121316] border border-white/[0.09] p-4 sm:p-5 space-y-4 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.8)]">
      {/* Studio Archival Paper Mat (Passe-Partout with Balanced Margins on All Viewports) */}
      <div className="relative w-full aspect-[16/11] rounded-xl bg-[#F4F3F0] border border-black/[0.06] overflow-hidden select-none">
        {/* Subtle studio corner vignette on archival paper */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(20,23,24,0.06)_100%)]"
        />

        {/* Centered Safe Mat Frame (all 3 plates fit cleanly via h-full from 320px to 4K) */}
        <div className="absolute inset-4 sm:inset-7 flex items-center justify-center">
          <div
            ref={plateRef}
            data-loupe-stage="true"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={{ aspectRatio: `${activePlate.width} / ${activePlate.height}` }}
            className="relative h-full max-w-full cursor-crosshair"
          >
            {/* Full-Resolution Archival Folio Plate */}
            <div
              className={`relative w-full h-full rounded-[6px] overflow-hidden shadow-[0_22px_50px_-14px_rgba(20,23,24,0.34),0_6px_16px_-4px_rgba(20,23,24,0.16)] ring-1 ring-black/[0.08] transition-[filter] duration-200 ${
                showLoupe ? "brightness-[0.91]" : "brightness-100"
              }`}
            >
              <Image
                key={activePlate.id}
                src={activePlate.src}
                alt={activePlate.alt}
                width={activePlate.width}
                height={activePlate.height}
                unoptimized
                className="w-full h-full object-cover block"
              />
            </div>

            {/* Calibrated 2.0x Native-Pixel Optical Collector Loupe */}
            <motion.div
              data-loupe-lens="true"
              aria-hidden="true"
              initial={false}
              animate={{ opacity: showLoupe ? 1 : 0, scale: showLoupe ? 1 : 0.92 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: LOUPE_SIZE,
                height: LOUPE_SIZE,
                left: 0,
                top: 0,
                x: shouldReduceMotion ? pxX - LOUPE_SIZE / 2 : lensTranslateX,
                y: shouldReduceMotion ? pxY - LOUPE_SIZE / 2 : lensTranslateY,
                backgroundImage: `url(${activePlate.src})`,
                backgroundRepeat: "no-repeat",
                backgroundSize: `${plateDims.width * ZOOM_FACTOR}px ${plateDims.height * ZOOM_FACTOR}px`,
                backgroundPosition: `${bgOffsetX}px ${bgOffsetY}px`,
              }}
              className="pointer-events-none absolute z-20 rounded-full border-2 border-[#ff7235] shadow-[0_26px_60px_rgba(0,0,0,0.58),inset_0_0_24px_rgba(0,0,0,0.2)] ring-[5px] ring-black/30 bg-[#F4F3F0]"
            >
              {/* Subtle optical glass reflection arc */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 28%, transparent 52%)",
                }}
              />
              {/* Precision center reticle */}
              <div className="absolute inset-0 rounded-full flex items-center justify-center">
                <span className="w-3 h-3 rounded-full border border-[#ff7235]/80" />
              </div>
              {/* Rim optical zoom readout */}
              <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#121316] border border-[#ff7235]/60 text-[10px] font-mono font-semibold text-[#f2f5f1] tracking-wider shadow-md">
                2.0x
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Unified Console Dock: Interactive 3-Plate Switcher + 2.0x Optical Presets */}
      <div className="space-y-3.5 pt-0.5">
        {/* Real Interactive Plate Switcher */}
        <div
          role="tablist"
          aria-label="Select Atlas Maior archival plate"
          className="grid grid-cols-3 gap-2 sm:gap-2.5"
        >
          {ARCHIVAL_PLATES.map((plate) => {
            const isActive = plate.id === activePlateId;
            return (
              <button
                key={plate.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectPlate(plate.id)}
                className={`tm-press group flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-2.5 p-2 rounded-xl border text-left transition-colors cursor-pointer ${
                  isActive
                    ? "bg-white/[0.07] border-[#ff7235]/65"
                    : "bg-white/[0.02] hover:bg-white/[0.05] border-white/[0.08]"
                }`}
              >
                <div className="relative w-full sm:w-10 h-11 sm:h-10 rounded-lg overflow-hidden bg-[#F4F3F0] shrink-0 ring-1 ring-black/10">
                  <Image
                    src={plate.src}
                    alt={plate.label}
                    width={80}
                    height={80}
                    unoptimized
                    className="w-full h-full object-cover block"
                  />
                </div>
                <div className="min-w-0 w-full">
                  <div
                    className={`text-[11px] sm:text-xs font-medium truncate ${
                      isActive ? "text-[#f2f5f1]" : "text-[#c4cacd] group-hover:text-[#f2f5f1]"
                    }`}
                  >
                    {plate.label}
                  </div>
                  <div className="text-[10px] font-mono text-[#8e9598] tabular-nums mt-0.5 truncate">
                    {plate.meta}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Optical Loupe Presets & Live Inspection Caption */}
        <div className="pt-3 border-t border-white/[0.07] space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#adb3b7] pr-1">
              <Search className="w-3.5 h-3.5 text-[#ff7235]" aria-hidden="true" />
              2.0x Loupe Presets:
            </span>
            {ARCHIVAL_HOTSPOTS.map((spot) => {
              const isSelected = activePresetId === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectPreset(spot)}
                  className={`tm-press min-h-[34px] px-3 py-1 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#ff7235] border-[#ff7235] text-[#08090a] font-semibold"
                      : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-[#c4cacd]"
                  }`}
                >
                  {spot.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs font-mono text-[#adb3b7] leading-relaxed min-h-[1.25rem]">
            {activePreset
              ? activePreset.note
              : "Move cursor across the plate or tap any preset to inspect native print engraving detail."}
          </p>
        </div>
      </div>
    </div>
  );
}
