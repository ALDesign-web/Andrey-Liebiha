"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  animate,
  useDragControls,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { Check, ChevronUp, Lock, Minus, Plus, RotateCcw, Sparkles, X } from "lucide-react";
import { playTactileSound } from "@/lib/tactileAudio";
import { IPhoneProFrame, type DynamicIslandState } from "./IPhoneProFrame";

export type SheetDetent = "closed" | "half" | "expanded";
type SpringPresetId = "snappy" | "bouncy" | "luxury" | "custom";
type PayMode = "wallet" | "inline";
type OrderStage = "idle" | "processing" | "confirmed";

interface SpringPreset {
  id: Exclude<SpringPresetId, "custom">;
  name: string;
  tag: string;
  stiffness: number;
  damping: number;
  mass: number;
  note: string;
}

const SPRING_PRESETS: SpringPreset[] = [
  {
    id: "snappy",
    name: "Apple HIG Snappy",
    tag: "Default iOS Sheet",
    stiffness: 420,
    damping: 34,
    mass: 1,
    note: "Crisp deceleration with minimal overshoot. Tuned for frequent commerce gestures.",
  },
  {
    id: "bouncy",
    name: "Expressive Bounce",
    tag: "Tactile Overshoot",
    stiffness: 480,
    damping: 18,
    mass: 0.95,
    note: "High-energy impulse with visible settle for celebratory and reward interactions.",
  },
  {
    id: "luxury",
    name: "Luxury Damped",
    tag: "Weighted Glide",
    stiffness: 230,
    damping: 30,
    mass: 1.15,
    note: "Heavier inertial mass tuned for collector lookbooks and unhurried inspection sheets.",
  },
];

/**
 * Integrates the damped harmonic oscillator x'' + (c/m)x' + (k/m)(x - 1) = 0
 * to render an accurate SVG spring response curve alongside settling time and overshoot.
 */
function simulateSpringCurve(stiffness: number, damping: number, mass: number) {
  const durationSec = 1.1;
  const steps = 66;
  const dt = durationSec / steps;
  let x = 0;
  let v = 0;
  let maxVal = 0;
  let settleMs = Math.round(durationSec * 1000);

  const samples: { t: number; x: number }[] = [{ t: 0, x: 0 }];
  for (let i = 1; i <= steps; i++) {
    // Sub-step integration for numerical stability at high stiffness
    const subSteps = 4;
    const h = dt / subSteps;
    for (let s = 0; s < subSteps; s++) {
      const a = (-stiffness * (x - 1) - damping * v) / mass;
      v += a * h;
      x += v * h;
    }
    if (x > maxVal) maxVal = x;
    samples.push({ t: i * dt, x });
  }

  // Last point where displacement exceeds 1.5% tolerance
  for (let i = samples.length - 1; i >= 0; i--) {
    if (Math.abs(samples[i].x - 1) > 0.015) {
      settleMs = Math.min(1100, Math.round(samples[Math.min(samples.length - 1, i + 1)].t * 1000));
      break;
    }
    if (i === 0) settleMs = 120;
  }

  // Map t in [0, 1.1] -> [6, 214], x in [0, 1.35] -> [60, 8]
  const mapX = (t: number) => 6 + (t / durationSec) * 208;
  const mapY = (val: number) => 60 - Math.max(-0.08, Math.min(1.36, val)) * 38;
  const targetY = mapY(1);

  const linePath = samples
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${mapX(pt.t).toFixed(1)} ${mapY(pt.x).toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L ${mapX(durationSec).toFixed(1)} 62 L 6 62 Z`;

  const zeta = damping / (2 * Math.sqrt(stiffness * mass));
  const regime = zeta < 0.85 ? "Underdamped" : zeta <= 1.12 ? "Near-Critical" : "Overdamped";
  const overshootPct = Math.max(0, Math.round((maxVal - 1) * 100));

  return { linePath, areaPath, targetY, settleMs, overshootPct, regime };
}

export function ExpressSheetLab() {
  const shouldReduceMotion = useReducedMotion();
  const dragControls = useDragControls();
  const sheetY = useMotionValue(0);
  const timerRef = useRef<number | null>(null);

  const [detent, setDetent] = useState<SheetDetent>("half");
  const [presetId, setPresetId] = useState<SpringPresetId>("snappy");
  const [stiffness, setStiffness] = useState(420);
  const [damping, setDamping] = useState(34);
  const [mass, setMass] = useState(1);

  const [payMode, setPayMode] = useState<PayMode>("wallet");
  const [shippingTier, setShippingTier] = useState<"express" | "standard">("express");
  const [quantity, setQuantity] = useState(1);
  const [fullName, setFullName] = useState("Olena Kovalenko");
  const [phoneInput, setPhoneInput] = useState("+380 67 000 42 18");
  const [branchInput, setBranchInput] = useState("Kyiv, Nova Poshta #14");
  const [orderStage, setOrderStage] = useState<OrderStage>("idle");

  // Gesture telemetry
  const [dragYTelemetry, setDragYTelemetry] = useState(0);
  const [lastVelocity, setLastVelocity] = useState(0);
  const [hapticPulseKey, setHapticPulseKey] = useState(0);

  const activePreset = SPRING_PRESETS.find((p) => p.id === presetId);
  const springCurve = useMemo(
    () => simulateSpringCurve(stiffness, damping, mass),
    [stiffness, damping, mass]
  );

  const unitPrice = 1595;
  const totalPrice = unitPrice * quantity;

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const islandState: DynamicIslandState =
    orderStage === "processing"
      ? "scanning"
      : orderStage === "confirmed"
        ? "confirmed"
        : "idle";

  const islandLabel =
    orderStage === "processing"
      ? "Face ID"
      : orderStage === "confirmed"
        ? `Paid ₴${totalPrice.toLocaleString("en-US")}`
        : undefined;

  const snapSheetToRest = (velocity?: number) => {
    if (shouldReduceMotion) {
      sheetY.set(0);
      return;
    }
    animate(sheetY, 0, {
      type: "spring",
      stiffness,
      damping,
      mass,
      ...(typeof velocity === "number" ? { velocity } : {}),
    });
  };

  const selectDetent = (next: SheetDetent) => {
    if (next !== "closed" && detent !== "closed") {
      snapSheetToRest();
    }
    setDetent(next);
    setDragYTelemetry(0);
    playTactileSound(next === "closed" ? "toggle-off" : "ivory");
  };

  const applyPreset = (preset: SpringPreset) => {
    setPresetId(preset.id);
    setStiffness(preset.stiffness);
    setDamping(preset.damping);
    setMass(preset.mass);
    playTactileSound("ivory");
  };

  const handleDrag = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setDragYTelemetry(Math.round(info.offset.y));
    setLastVelocity(Math.round(info.velocity.y));
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setLastVelocity(Math.round(info.velocity.y));
    setDragYTelemetry(0);

    if (detent === "expanded") {
      if (info.offset.y > 165 || info.velocity.y > 680) {
        selectDetent("closed");
        return;
      }
      if (info.offset.y > 48 || info.velocity.y > 240) {
        setDetent("half");
        playTactileSound("ivory");
      }
      snapSheetToRest(info.velocity.y);
      return;
    }

    if (detent === "half") {
      if (info.offset.y < -36 || info.velocity.y < -260) {
        setDetent("expanded");
        playTactileSound("ivory");
        snapSheetToRest(info.velocity.y);
        return;
      }
      if (info.offset.y > 68 || info.velocity.y > 280) {
        selectDetent("closed");
        return;
      }
      snapSheetToRest(info.velocity.y);
    }
  };

  const handleCheckoutSubmit = () => {
    if (orderStage !== "idle") return;
    setOrderStage("processing");
    playTactileSound("toggle-on");
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(
      () => {
        setOrderStage("confirmed");
        setHapticPulseKey((k) => k + 1);
        playTactileSound("jade");
      },
      shouldReduceMotion ? 90 : 720
    );
  };

  const handleReset = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (detent !== "closed") {
      if (shouldReduceMotion) {
        sheetY.set(0);
      } else {
        animate(sheetY, 0, {
          type: "spring",
          stiffness: 420,
          damping: 34,
          mass: 1,
        });
      }
    }
    setOrderStage("idle");
    setDetent("half");
    setPresetId("snappy");
    setStiffness(420);
    setDamping(34);
    setMass(1);
    setDragYTelemetry(0);
    setLastVelocity(0);
    setQuantity(1);
    playTactileSound("ivory");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left: Exact 9:19.5 Edge-to-Edge iPhone Pro Hardware Stage */}
      <div className="lg:col-span-5 flex justify-center relative py-2">
        {/* Ambient studio pedestal glow behind iPhone */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="w-[310px] h-[380px] rounded-full bg-[radial-gradient(circle,rgba(255,114,53,0.14)_0%,rgba(255,114,53,0.03)_45%,transparent_72%)] blur-2xl" />
        </div>

        <IPhoneProFrame
          islandState={islandState}
          islandLabel={islandLabel}
          hapticPulseKey={hapticPulseKey}
          statusBarTone="light"
          homeBarTone="light"
          springConfig={{ stiffness, damping, mass }}
          className="relative z-10"
        >
          {/* Obsidian depth backdrop revealed only on expanded detent (native iOS UISheetPresentationController) */}
          <div className="relative flex-1 rounded-[39px] bg-[#050608] overflow-hidden">
            <motion.div
              animate={
                shouldReduceMotion
                  ? { scale: 1, y: 0, borderRadius: 39 }
                  : {
                      scale: detent === "expanded" ? 0.92 : 1,
                      y: detent === "expanded" ? 12 : 0,
                      borderRadius: detent === "expanded" ? 28 : 39,
                    }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.01 }
                  : { type: "spring", stiffness, damping, mass }
              }
              className="isolate [transform:translateZ(0)] absolute inset-0 flex flex-col justify-between bg-[#101218] overflow-hidden origin-top will-change-transform"
            >
              {/* Full-Bleed Edge-to-Edge Collector Cover Behind Dynamic Island */}
              <div className="relative h-[58%] w-full overflow-hidden bg-[#ECE9E2]">
                <Image
                  src="/projects/bookify/loupe/atlas-cover.webp"
                  alt="Joan Blaeu Atlas Maior hardcover edition bleeding behind Dynamic Island"
                  fill
                  sizes="310px"
                  unoptimized
                  className="object-cover object-top block"
                />
                {/* Top readability scrim for 9:41 / 5G status icons */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/65 via-black/25 to-transparent"
                />
                {/* Bottom atmospheric transition into dark PDP sheet */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#101218] via-[#101218]/75 to-transparent"
                />
              </div>

              {/* Lower Product Info & Action Dock (Safe-Area Bottom Padding Above Home Indicator) */}
              <div className="relative z-10 -mt-8 px-4 pb-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-[#ff8547] uppercase tracking-wider">
                      Collector Folio · 95/100
                    </span>
                    <span className="text-[#adb3b7]">512 pp</span>
                  </div>
                  <h3 className="text-[19px] font-semibold tracking-tight text-[#f2f5f1] mt-1 leading-tight">
                    Joan Blaeu. Atlas Maior
                  </h3>
                  <p className="text-[11px] text-[#adb3b7] mt-1.5 leading-relaxed">
                    Archival linen reprint with gilded compass spreads and trilingual commentary.
                  </p>

                  <div className="grid grid-cols-2 gap-1.5 mt-3 text-[10px] font-mono">
                    <div className="rounded-lg bg-white/[0.05] border border-white/[0.08] px-2.5 py-1.5 text-[#d4d8da]">
                      Weight: 4.27 kg
                    </div>
                    <div className="rounded-lg bg-white/[0.05] border border-white/[0.08] px-2.5 py-1.5 text-[#d4d8da]">
                      24.7 x 37.5 cm
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-mono text-[#adb3b7] block">
                      Collector Price
                    </span>
                    <span className="text-lg font-semibold font-mono text-[#f2f5f1] tabular-nums">
                      ₴{totalPrice.toLocaleString("en-US")}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderStage("idle");
                      selectDetent("half");
                    }}
                    className="tm-press min-h-[42px] px-4 rounded-xl bg-[#ff7235] hover:bg-[#ff834d] text-[#08090a] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Express Buy
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Interactive Dimming Scrim */}
            <AnimatePresence>
              {detent !== "closed" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: detent === "expanded" ? 0.68 : 0.44 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
                  onClick={() => selectDetent("closed")}
                  className="absolute inset-0 bg-black/90 backdrop-blur-[2px] z-10"
                />
              )}
            </AnimatePresence>

            {/* Multi-Detent Draggable Sheet (Flush to Bottom OLED Edge with Rubber-Band Skirt) */}
            <AnimatePresence>
              {detent !== "closed" && (
                <motion.div
                  data-sheet-detent={detent}
                  drag={shouldReduceMotion ? false : "y"}
                  dragControls={dragControls}
                  dragListener={false}
                  dragMomentum={false}
                  dragConstraints={{ top: detent === "expanded" ? -24 : -72, bottom: 260 }}
                  dragElastic={0.12}
                  onDrag={handleDrag}
                  onDragEnd={handleDragEnd}
                  style={shouldReduceMotion ? undefined : { y: sheetY }}
                  initial={shouldReduceMotion ? { opacity: 1 } : { y: 520 }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { y: 520 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.01 }
                      : { type: "spring", stiffness, damping, mass }
                  }
                  className="absolute inset-x-0 bottom-0 -mb-[96px] z-20 rounded-t-[28px] bg-[#161922] border-t border-white/[0.16] px-4 pb-[124px] shadow-[0_-22px_50px_rgba(0,0,0,0.82)] flex flex-col"
                >
                  {/* Drag Handle + Header */}
                  <div
                    onPointerDown={(e) => {
                      if (!shouldReduceMotion) dragControls.start(e);
                    }}
                    className="touch-none cursor-grab active:cursor-grabbing -mx-4 px-4 pt-2.5 pb-2 flex flex-col gap-2 select-none"
                  >
                    <div className="flex justify-center">
                      <span className="w-9 h-1 rounded-full bg-white/30" aria-hidden="true" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[13px] font-semibold text-[#f2f5f1]">
                          Express Checkout
                        </span>
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={() => selectDetent(detent === "half" ? "expanded" : "half")}
                          aria-label={
                            detent === "half" ? "Expand checkout sheet" : "Collapse to half sheet"
                          }
                          className="px-1.5 py-0.5 rounded-md bg-white/[0.08] hover:bg-white/[0.15] text-[10px] font-mono text-[#ff8547] inline-flex items-center gap-0.5 transition-colors cursor-pointer"
                        >
                          <ChevronUp
                            className={`w-3 h-3 transition-transform ${
                              detent === "expanded" ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                          {detent === "half" ? "Expand" : "Compact"}
                        </button>
                      </div>
                      <button
                        type="button"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={() => selectDetent("closed")}
                        aria-label="Dismiss checkout sheet"
                        className="w-7 h-7 rounded-full bg-white/[0.08] hover:bg-white/[0.15] flex items-center justify-center text-[#adb3b7] hover:text-white transition-colors cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Mode Tabs inside Sheet */}
                  <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#0b0d12] border border-white/[0.08] mb-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setPayMode("wallet");
                        setOrderStage("idle");
                        playTactileSound("ivory");
                      }}
                      className={`min-h-[34px] rounded-lg text-[11px] font-mono transition-colors cursor-pointer ${
                        payMode === "wallet"
                          ? "bg-[#f2f5f1] text-[#08090a] font-semibold"
                          : "text-[#adb3b7] hover:text-white"
                      }`}
                    >
                      Apple Pay
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPayMode("inline");
                        setOrderStage("idle");
                        if (detent === "half") selectDetent("expanded");
                        else playTactileSound("ivory");
                      }}
                      className={`min-h-[34px] rounded-lg text-[11px] font-mono transition-colors cursor-pointer ${
                        payMode === "inline"
                          ? "bg-[#ff7235] text-[#08090a] font-semibold"
                          : "text-[#adb3b7] hover:text-white"
                      }`}
                    >
                      3-Field Quick
                    </button>
                  </div>

                  {/* Summary Row with Quantity Stepper */}
                  <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-3 py-2 mb-2.5 flex items-center justify-between gap-2 text-[11px] font-mono">
                    <div className="min-w-0">
                      <div className="text-[#f2f5f1] font-medium truncate">Atlas Maior</div>
                      <div className="text-[10px] text-[#adb3b7]">
                        {shippingTier === "express" ? "Nova Poshta Priority" : "Standard Courier"}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setQuantity((q) => Math.max(1, q - 1));
                          playTactileSound("ivory");
                        }}
                        aria-label="Decrease quantity"
                        className="w-6 h-6 rounded-md bg-white/[0.08] hover:bg-white/[0.16] flex items-center justify-center text-[#f2f5f1] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-4 text-center text-[#f2f5f1] tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setQuantity((q) => Math.min(5, q + 1));
                          playTactileSound("ivory");
                        }}
                        aria-label="Increase quantity"
                        className="w-6 h-6 rounded-md bg-white/[0.08] hover:bg-white/[0.16] flex items-center justify-center text-[#f2f5f1] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Expanded Detent Extra Fields */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: detent === "expanded" ? "auto" : 0,
                      opacity: detent === "expanded" ? 1 : 0,
                    }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.01 }
                        : { type: "spring", stiffness, damping }
                    }
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 pb-2.5">
                      <div className="grid grid-cols-2 gap-1.5">
                        {(["express", "standard"] as const).map((tier) => (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => {
                              setShippingTier(tier);
                              playTactileSound("ivory");
                            }}
                            className={`py-1.5 px-2 rounded-lg text-[10px] font-mono border text-left transition-colors cursor-pointer ${
                              shippingTier === tier
                                ? "bg-[#ff7235]/15 border-[#ff7235]/50 text-[#f2f5f1]"
                                : "bg-[#0b0d12] border-white/[0.08] text-[#adb3b7]"
                            }`}
                          >
                            <div className="font-semibold">
                              {tier === "express" ? "Priority Air" : "Courier"}
                            </div>
                            <div className="text-[9px] text-[#adb3b7]">
                              {tier === "express" ? "Tomorrow · Free" : "2-3 Days"}
                            </div>
                          </button>
                        ))}
                      </div>

                      {payMode === "inline" && (
                        <div className="space-y-1.5">
                          <input
                            type="text"
                            aria-label="Recipient name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Full Name"
                            className="w-full h-8 px-2.5 rounded-lg bg-[#0b0d12] border border-white/12 text-[11px] font-mono text-[#f2f5f1] focus:outline-none focus:border-[#ff7235]"
                          />
                          <div className="grid grid-cols-2 gap-1.5">
                            <input
                              type="tel"
                              aria-label="Recipient phone"
                              value={phoneInput}
                              onChange={(e) => setPhoneInput(e.target.value)}
                              placeholder="Phone"
                              className="w-full h-8 px-2.5 rounded-lg bg-[#0b0d12] border border-white/12 text-[10px] font-mono text-[#f2f5f1] focus:outline-none focus:border-[#ff7235]"
                            />
                            <input
                              type="text"
                              aria-label="Delivery branch"
                              value={branchInput}
                              onChange={(e) => setBranchInput(e.target.value)}
                              placeholder="Branch"
                              className="w-full h-8 px-2.5 rounded-lg bg-[#0b0d12] border border-white/12 text-[10px] font-mono text-[#f2f5f1] focus:outline-none focus:border-[#ff7235]"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>

                  {/* Persistent Pay CTA */}
                  <button
                    type="button"
                    onClick={handleCheckoutSubmit}
                    className={`tm-press min-h-[42px] w-full rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      orderStage === "confirmed"
                        ? "bg-emerald-500 text-[#08090a]"
                        : "bg-[#ff7235] hover:bg-[#ff834d] text-[#08090a]"
                    }`}
                  >
                    {orderStage === "idle" && (
                      <>
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        {payMode === "wallet"
                          ? `Pay ₴${totalPrice.toLocaleString("en-US")} with Face ID`
                          : `Complete Order · ₴${totalPrice.toLocaleString("en-US")}`}
                      </>
                    )}
                    {orderStage === "processing" && <span>Authorizing Face ID...</span>}
                    {orderStage === "confirmed" && (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        Confirmed Under 45s
                      </>
                    )}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </IPhoneProFrame>
      </div>

      {/* Right: Real-Time Spring Physics Studio & Gesture Telemetry */}
      <div className="lg:col-span-7 space-y-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#ff8547]">
            Multi-Detent Physics · UISheetPresentationController
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#f2f5f1] mt-2 mb-2.5">
            Zero-redirect checkout with real-time spring physics.
          </h3>
          <p className="text-sm sm:text-base text-[#adb3b7] leading-relaxed">
            Drag the sheet upward into the full 3-field form or flick downward to dismiss. Tune
            stiffness and damping live below to see how damping ratio shapes both background depth
            scaling and Dynamic Island confirmation.
          </p>
        </div>

        {/* Live Spring Physics Studio */}
        <div className="rounded-2xl bg-[#0a0b0e] border border-white/[0.08] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-[#f2f5f1] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#ff7235]" aria-hidden="true" />
              Live Spring Curve Simulator
            </span>
            <span className="text-[11px] font-mono text-[#ff8547] tabular-nums">
              {springCurve.regime} · {springCurve.settleMs}ms settle · {springCurve.overshootPct}% overshoot
            </span>
          </div>

          {/* 3 Quick Presets */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {SPRING_PRESETS.map((preset) => {
              const selected = preset.id === presetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#ff7235]/12 border-[#ff7235]/60 text-[#f2f5f1]"
                      : "bg-[#121316] border-white/[0.08] hover:border-white/20 text-[#adb3b7]"
                  }`}
                >
                  <div className="text-xs font-semibold text-[#f2f5f1]">{preset.name}</div>
                  <div className="text-[10px] font-mono text-[#adb3b7] mt-0.5">{preset.tag}</div>
                </button>
              );
            })}
          </div>

          {/* Real Computed Harmonic Oscillator Graph + Live Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-3 border-t border-white/[0.06]">
            <div className="sm:col-span-6">
              <svg
                viewBox="0 0 220 68"
                fill="none"
                aria-hidden="true"
                className="w-full h-[76px] rounded-xl bg-[#121316] border border-white/[0.06]"
              >
                <defs>
                  <linearGradient id="springAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff7235" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#ff7235" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Target equilibrium reference line */}
                <line
                  x1="6"
                  y1={springCurve.targetY}
                  x2="214"
                  y2={springCurve.targetY}
                  stroke="rgba(255,255,255,0.16)"
                  strokeDasharray="3 3"
                />
                <path d={springCurve.areaPath} fill="url(#springAreaGrad)" />
                <path
                  d={springCurve.linePath}
                  stroke="#ff7235"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="sm:col-span-6 space-y-3">
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                  <label htmlFor="spring-stiffness" className="text-[#adb3b7]">
                    Stiffness (k)
                  </label>
                  <span className="text-[#f2f5f1] tabular-nums">{stiffness}</span>
                </div>
                <input
                  id="spring-stiffness"
                  type="range"
                  min={140}
                  max={620}
                  step={10}
                  value={stiffness}
                  onChange={(e) => {
                    setStiffness(Number(e.target.value));
                    setPresetId("custom");
                  }}
                  className="custom-range-slider bg-white/10"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                  <label htmlFor="spring-damping" className="text-[#adb3b7]">
                    Damping (c)
                  </label>
                  <span className="text-[#f2f5f1] tabular-nums">{damping}</span>
                </div>
                <input
                  id="spring-damping"
                  type="range"
                  min={12}
                  max={48}
                  step={1}
                  value={damping}
                  onChange={(e) => {
                    setDamping(Number(e.target.value));
                    setPresetId("custom");
                  }}
                  className="custom-range-slider bg-white/10"
                />
              </div>
            </div>
          </div>

          <p className="text-xs text-[#adb3b7] leading-relaxed">
            {activePreset
              ? activePreset.note
              : `Custom spring tuned to k=${stiffness}, c=${damping} (${springCurve.regime.toLowerCase()}, settles in ${springCurve.settleMs}ms). Toggle detents below to feel it live.`}
          </p>
        </div>

        {/* Detent Controller & Real-Time Gesture Telemetry */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="rounded-xl bg-[#0a0b0e] border border-white/[0.07] p-3">
            <div className="text-[10px] font-mono text-[#adb3b7]">Detent</div>
            <div className="text-sm font-mono font-semibold text-[#f2f5f1] capitalize mt-0.5">
              {detent}
            </div>
          </div>
          <div className="rounded-xl bg-[#0a0b0e] border border-white/[0.07] p-3">
            <div className="text-[10px] font-mono text-[#adb3b7]">Drag Y Offset</div>
            <div className="text-sm font-mono font-semibold text-[#f2f5f1] tabular-nums mt-0.5">
              {dragYTelemetry}px
            </div>
          </div>
          <div className="rounded-xl bg-[#0a0b0e] border border-white/[0.07] p-3">
            <div className="text-[10px] font-mono text-[#adb3b7]">Release Velocity</div>
            <div className="text-sm font-mono font-semibold text-[#f2f5f1] tabular-nums mt-0.5">
              {lastVelocity} px/s
            </div>
          </div>
          <div className="rounded-xl bg-[#ff7235]/10 border border-[#ff7235]/30 p-3">
            <div className="text-[10px] font-mono text-[#ff8547]">CVR Impact</div>
            <div className="text-sm font-mono font-semibold text-[#f2f5f1] tabular-nums mt-0.5">
              45s · 5.8%
            </div>
          </div>
        </div>

        {/* Direct Detent Trigger Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {(["expanded", "half", "closed"] as const).map((target) => {
            const active = detent === target;
            return (
              <button
                key={target}
                type="button"
                onClick={() => selectDetent(target)}
                className={`tm-press min-h-[42px] px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#ff7235] text-[#08090a]"
                    : "bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 text-[#f2f5f1]"
                }`}
              >
                {target === "expanded"
                  ? "Full Detent"
                  : target === "half"
                    ? "Half Detent"
                    : "Dismiss Sheet"}
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs font-mono text-[#adb3b7] hover:text-[#f2f5f1] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#ff7235]" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
