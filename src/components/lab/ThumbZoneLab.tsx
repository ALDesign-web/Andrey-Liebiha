"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Compass, Hand, Play, RotateCcw } from "lucide-react";
import { playTactileSound } from "@/lib/tactileAudio";
import { IPhoneProFrame } from "./IPhoneProFrame";

type HandSide = "right" | "left";
type ReachZone = "natural" | "stretch" | "shift";
type ScreenStudyId = "gameplay" | "victory";

interface BenchmarkTarget {
  id: number;
  x: number; // 0..180 viewBox units (right-hand baseline)
  y: number; // 0..390 viewBox units
  expectedZone: "natural" | "shift";
  label: string;
}

const SCREEN_STUDIES: Record<
  ScreenStudyId,
  { id: ScreenStudyId; label: string; src: string; alt: string; statusTone: "light" | "dark" }
> = {
  gameplay: {
    id: "gameplay",
    label: "Gameplay Dock",
    src: "/projects/mahjong/screens/02_gameplay_board.webp",
    alt: "Expedition Mahjong full-bleed gameplay layout under ergonomic thumb-reach arcs",
    statusTone: "dark",
  },
  victory: {
    id: "victory",
    label: "Victory CTA",
    src: "/projects/mahjong/screens/03_victory_celebration.webp",
    alt: "Expedition Mahjong full-bleed victory hierarchy under ergonomic thumb-reach arcs",
    statusTone: "dark",
  },
};

const BENCHMARK_TARGETS: BenchmarkTarget[] = [
  { id: 1, x: 118, y: 332, expectedZone: "natural", label: "Hint Booster" },
  { id: 2, x: 30, y: 76, expectedZone: "shift", label: "Top Score Pill" },
  { id: 3, x: 74, y: 336, expectedZone: "natural", label: "Shuffle Action" },
  { id: 4, x: 38, y: 102, expectedZone: "shift", label: "Upper Corner" },
  { id: 5, x: 146, y: 324, expectedZone: "natural", label: "Settings Dock" },
];

const SVG_W = 180;
const SVG_H = 390;

export function ThumbZoneLab() {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const [screenId, setScreenId] = useState<ScreenStudyId>("gameplay");
  const [hand, setHand] = useState<HandSide>("right");
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [targetDensity, setTargetDensity] = useState<"tactile" | "compact">("tactile");

  // Biomechanical hover/tap probe in 180x390 full-screen SVG coordinates
  const [probe, setProbe] = useState<{ x: number; y: number }>({ x: 112, y: 326 });

  // 5-Tap Reachability Speed Test
  const [testActive, setTestActive] = useState(false);
  const [testIndex, setTestIndex] = useState(0);
  const [targetShownAt, setTargetShownAt] = useState<number>(0);
  const [naturalTimes, setNaturalTimes] = useState<number[]>([]);
  const [shiftTimes, setShiftTimes] = useState<number[]>([]);
  const [testDone, setTestDone] = useState(false);

  const activeScreen = SCREEN_STUDIES[screenId];

  const pivotX = hand === "right" ? 166 : 14;
  const pivotY = 334;

  const dx = probe.x - pivotX;
  const dy = probe.y - pivotY;
  const distSvg = Math.hypot(dx, dy);
  const zone: ReachZone = distSvg <= 132 ? "natural" : distSvg <= 215 ? "stretch" : "shift";

  // 6.3" iPhone Pro OLED physical width (~68mm across 180 SVG units => 0.38 mm/unit)
  const distMm = Math.round(distSvg * 0.38);
  const angleDeg = Math.round((Math.atan2(Math.abs(dy), Math.abs(dx)) * 180) / Math.PI);

  // Live Fitts's Law Index of Difficulty: ID = log2(D / W + 1), where W = 9.5mm (48pt) vs 6.0mm (32pt)
  const targetWidthMm = targetDensity === "tactile" ? 9.5 : 6.0;
  const fittsId = Number(Math.log2(Math.max(4, distMm) / targetWidthMm + 1).toFixed(2));
  const gripPenaltyMs = zone === "shift" ? 160 : zone === "stretch" ? 45 : 0;
  const predictedTapMs = Math.round(135 + 95 * fittsId + gripPenaltyMs);

  const updateProbeFromPointer = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return;
    const x = Math.max(8, Math.min(172, ((clientX - rect.left) / rect.width) * SVG_W));
    const y = Math.max(20, Math.min(374, ((clientY - rect.top) / rect.height) * SVG_H));
    setProbe({ x, y });
  };

  const handleStartTest = () => {
    setTestActive(true);
    setTestDone(false);
    setTestIndex(0);
    setNaturalTimes([]);
    setShiftTimes([]);
    setTargetShownAt(Date.now());
    playTactileSound("toggle-on");
  };

  const handleBenchmarkTap = (target: BenchmarkTarget) => {
    const now = Date.now();
    const elapsed = Math.max(90, Math.min(2800, now - targetShownAt));
    if (target.expectedZone === "natural") {
      setNaturalTimes((prev) => [...prev, elapsed]);
      playTactileSound("jade");
    } else {
      setShiftTimes((prev) => [...prev, elapsed]);
      playTactileSound("stone");
    }

    if (testIndex + 1 >= BENCHMARK_TARGETS.length) {
      setTestActive(false);
      setTestDone(true);
    } else {
      setTestIndex((idx) => idx + 1);
      setTargetShownAt(Date.now());
    }
  };

  const activeTargetRaw = testActive ? BENCHMARK_TARGETS[testIndex] : null;
  const activeTarget = activeTargetRaw
    ? {
        ...activeTargetRaw,
        x: hand === "right" ? activeTargetRaw.x : SVG_W - activeTargetRaw.x,
      }
    : null;

  const avgNatural =
    naturalTimes.length > 0
      ? Math.round(naturalTimes.reduce((a, b) => a + b, 0) / naturalTimes.length)
      : null;
  const avgShift =
    shiftTimes.length > 0
      ? Math.round(shiftTimes.reduce((a, b) => a + b, 0) / shiftTimes.length)
      : null;

  const zoneLabel =
    zone === "natural"
      ? "Natural Arc"
      : zone === "stretch"
        ? "Stretch Zone"
        : "Grip Shift";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left: Exact 9:19.5 Edge-to-Edge iPhone Pro Ergonomic Probe Stage */}
      <div className="lg:col-span-5 flex justify-center relative py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="w-[300px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.12)_0%,rgba(255,114,53,0.05)_48%,transparent_72%)] blur-2xl" />
        </div>

        <IPhoneProFrame
          islandState={testActive ? "haptic" : "idle"}
          islandLabel={testActive ? `Tap ${testIndex + 1}/5` : undefined}
          statusBarTone={activeScreen.statusTone}
          homeBarTone="light"
          className="relative z-10"
        >
          <div
            ref={stageRef}
            data-reach-canvas="true"
            onPointerMove={(e) => {
              if (e.pointerType !== "touch") updateProbeFromPointer(e.clientX, e.clientY);
            }}
            onClick={(e) => updateProbeFromPointer(e.clientX, e.clientY)}
            className="relative w-full h-full overflow-hidden cursor-crosshair select-none"
          >
            {/* Full-Bleed Shipped Game Screen Behind Dynamic Island & Home Indicator */}
            <Image
              key={activeScreen.id}
              src={activeScreen.src}
              alt={activeScreen.alt}
              fill
              sizes="310px"
              unoptimized
              className="object-cover object-center block"
            />

            {/* Proportional 9:19.5 SVG Thumb Arc Map + Probe Vector */}
            <svg
              viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <defs>
                <radialGradient
                  id="naturalArcGrad"
                  cx={pivotX / SVG_W}
                  cy={pivotY / SVG_H}
                  r="0.72"
                >
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
                </radialGradient>
              </defs>

              {showHeatmap && (
                <g>
                  {/* Hard Reach Outer Tint */}
                  <rect width={SVG_W} height={SVG_H} fill="rgba(244, 63, 94, 0.13)" />
                  {/* Stretch Arc */}
                  <circle
                    cx={pivotX}
                    cy={pivotY}
                    r={215}
                    fill="rgba(245, 158, 11, 0.15)"
                    stroke="rgba(245, 158, 11, 0.7)"
                    strokeWidth="1.2"
                    strokeDasharray="4 3"
                  />
                  {/* Natural 1-Hand Thumb Arc */}
                  <circle
                    cx={pivotX}
                    cy={pivotY}
                    r={132}
                    fill="url(#naturalArcGrad)"
                    stroke="rgba(16, 185, 129, 0.9)"
                    strokeWidth="1.5"
                  />
                  {/* Subtle Arc Distance Labels */}
                  <text
                    x={hand === "right" ? 18 : 112}
                    y={236}
                    fill="rgba(255,255,255,0.88)"
                    fontSize="6.8"
                    fontFamily="monospace"
                  >
                    50mm Natural
                  </text>
                  <text
                    x={hand === "right" ? 14 : 108}
                    y={146}
                    fill="rgba(255,255,255,0.8)"
                    fontSize="6.8"
                    fontFamily="monospace"
                  >
                    82mm Stretch
                  </text>
                </g>
              )}

              {/* Live Reach Vector from Palm Pivot */}
              <line
                x1={pivotX}
                y1={pivotY}
                x2={probe.x}
                y2={probe.y}
                stroke={
                  zone === "natural" ? "#10b981" : zone === "stretch" ? "#f59e0b" : "#f43f5e"
                }
                strokeWidth="1.4"
                strokeDasharray="3 2.5"
              />

              {/* Palm Anchor Pivot */}
              <circle
                cx={pivotX}
                cy={pivotY}
                r="4.5"
                fill="#ff7235"
                stroke="#08090a"
                strokeWidth="1.2"
              />

              {/* Cursor / Touch Probe Reticle */}
              <circle
                cx={probe.x}
                cy={probe.y}
                r="7.5"
                fill="rgba(8,9,10,0.42)"
                stroke={
                  zone === "natural" ? "#10b981" : zone === "stretch" ? "#f59e0b" : "#f43f5e"
                }
                strokeWidth="1.6"
              />
            </svg>

            {/* Bottom Hit-Target Density Comparator Ring (Safe-Area Above Floating Home Indicator) */}
            {showHeatmap && !testActive && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 bottom-6 flex justify-center"
              >
                <div
                  className={`w-full rounded-xl border px-2.5 flex items-center justify-between text-[10px] font-mono backdrop-blur-md transition-all duration-200 ${
                    targetDensity === "tactile"
                      ? "h-11 bg-emerald-950/80 border-emerald-400/75 text-emerald-100"
                      : "h-7 bg-rose-950/85 border-rose-400/75 text-rose-100"
                  }`}
                >
                  <span>
                    {targetDensity === "tactile"
                      ? "48px Safe Dock Targets"
                      : "32px Cramped (Mis-Tap Risk)"}
                  </span>
                  <span className="font-semibold">
                    {targetDensity === "tactile" ? "HIG PASS" : "FAIL"}
                  </span>
                </div>
              </div>
            )}

            {/* Playable 5-Tap Reach Benchmark Target */}
            {activeTarget && (
              <motion.button
                key={activeTarget.id}
                data-reach-target="true"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleBenchmarkTap(activeTarget);
                }}
                initial={shouldReduceMotion ? false : { scale: 0.75, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{
                  left: `${(activeTarget.x / SVG_W) * 100}%`,
                  top: `${(activeTarget.y / SVG_H) * 100}%`,
                  transform: "translate(-50%, -50%)",
                }}
                className="absolute z-20 min-w-[44px] min-h-[44px] px-3 rounded-full bg-[#ff7235] hover:bg-[#ff834d] text-[#08090a] text-[10px] font-mono font-bold shadow-[0_0_0_6px_rgba(255,114,53,0.3)] flex items-center justify-center whitespace-nowrap cursor-pointer"
              >
                Tap #{activeTarget.id}
              </motion.button>
            )}
          </div>
        </IPhoneProFrame>
      </div>

      {/* Right: Screen Selector, Handedness Switcher, Fitts's Law Telemetry & Benchmark */}
      <div className="lg:col-span-7 space-y-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#ff8547]">
            Biomechanical Ergonomics · Fitts&apos;s Law Telemetry
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#f2f5f1] mt-2 mb-2.5">
            Designing inside the natural thumb arc.
          </h3>
          <p className="text-sm sm:text-base text-[#adb3b7] leading-relaxed">
            Move your cursor across the full-bleed OLED screen to inspect physical thumb span and
            predicted Fitts&apos;s Law tap latency. Switch shipped screens, handedness, or target
            geometry to compare ergonomic efficiency.
          </p>
        </div>

        {/* Screen, Handedness & Heatmap Controls */}
        <div className="rounded-2xl bg-[#0a0b0e] border border-white/[0.08] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {/* Screen Switcher */}
            <div className="inline-flex p-1 rounded-full bg-[#121316] border border-white/10">
              {(["gameplay", "victory"] as const).map((id) => {
                const selected = screenId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setScreenId(id);
                      playTactileSound("ivory");
                    }}
                    className={`min-h-[34px] px-3 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                      selected
                        ? "bg-white/[0.14] text-[#f2f5f1] font-semibold"
                        : "text-[#adb3b7] hover:text-[#f2f5f1]"
                    }`}
                  >
                    {SCREEN_STUDIES[id].label}
                  </button>
                );
              })}
            </div>

            {/* Handedness */}
            <div className="inline-flex p-1 rounded-full bg-[#121316] border border-white/10">
              {(["right", "left"] as const).map((side) => {
                const selected = hand === side;
                return (
                  <button
                    key={side}
                    type="button"
                    onClick={() => {
                      setHand(side);
                      playTactileSound("ivory");
                    }}
                    className={`min-h-[34px] px-3 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                      selected
                        ? "bg-[#ff7235] text-[#08090a] font-semibold"
                        : "text-[#adb3b7] hover:text-[#f2f5f1]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Hand className="w-3.5 h-3.5" aria-hidden="true" />
                      {side === "right" ? "Right" : "Left"}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowHeatmap((prev) => !prev)}
              className={`min-h-[36px] px-3 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                showHeatmap
                  ? "bg-white/[0.08] border-white/20 text-[#f2f5f1]"
                  : "bg-transparent border-white/10 text-[#adb3b7]"
              }`}
            >
              Arcs: {showHeatmap ? "On" : "Off"}
            </button>
          </div>

          {/* Live Biomechanical & Fitts's Law Readout */}
          <div
            data-reach-readout="true"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3 border-t border-white/[0.06]"
          >
            <div className="rounded-xl bg-[#121316] border border-white/[0.06] p-2.5">
              <div className="text-[10px] font-mono text-[#adb3b7]">Reach Zone</div>
              <div
                className={`text-xs font-mono font-semibold mt-0.5 ${
                  zone === "natural"
                    ? "text-emerald-400"
                    : zone === "stretch"
                      ? "text-amber-400"
                      : "text-rose-400"
                }`}
              >
                {zoneLabel}
              </div>
            </div>
            <div className="rounded-xl bg-[#121316] border border-white/[0.06] p-2.5">
              <div className="text-[10px] font-mono text-[#adb3b7]">Thumb Span</div>
              <div className="text-xs font-mono font-semibold text-[#f2f5f1] tabular-nums mt-0.5 inline-flex items-center gap-1">
                <Compass className="w-3 h-3 text-[#ff7235]" aria-hidden="true" />
                {distMm} mm · {angleDeg}deg
              </div>
            </div>
            <div className="rounded-xl bg-[#121316] border border-white/[0.06] p-2.5">
              <div className="text-[10px] font-mono text-[#adb3b7]">Fitts ID</div>
              <div className="text-xs font-mono font-semibold text-[#f2f5f1] tabular-nums mt-0.5">
                {fittsId} bits
              </div>
            </div>
            <div className="rounded-xl bg-[#121316] border border-white/[0.06] p-2.5">
              <div className="text-[10px] font-mono text-[#adb3b7]">Est. Tap Time</div>
              <div className="text-xs font-mono font-semibold text-[#ff8547] tabular-nums mt-0.5">
                ~{predictedTapMs} ms
              </div>
            </div>
          </div>

          {/* Hit Target Geometry Toggle */}
          <div className="pt-3 border-t border-white/[0.06] grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setTargetDensity("tactile");
                playTactileSound("toggle-on");
              }}
              className={`min-h-[42px] px-3 rounded-xl text-xs font-mono border transition-colors cursor-pointer ${
                targetDensity === "tactile"
                  ? "bg-[#ff7235]/15 border-[#ff7235]/55 text-[#f2f5f1] font-semibold"
                  : "bg-white/[0.03] border-white/[0.08] text-[#adb3b7]"
              }`}
            >
              48px Tactile HIG
            </button>
            <button
              type="button"
              onClick={() => {
                setTargetDensity("compact");
                playTactileSound("toggle-off");
              }}
              className={`min-h-[42px] px-3 rounded-xl text-xs font-mono border transition-colors cursor-pointer ${
                targetDensity === "compact"
                  ? "bg-[#ff7235]/15 border-[#ff7235]/55 text-[#f2f5f1] font-semibold"
                  : "bg-white/[0.03] border-white/[0.08] text-[#adb3b7]"
              }`}
            >
              32px Mis-Tap Risk
            </button>
          </div>
        </div>

        {/* Playable 5-Tap Reachability Speed Benchmark */}
        <div className="rounded-2xl bg-[#0a0b0e] border border-white/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono uppercase tracking-wider text-[#f2f5f1]">
              Interactive 5-Tap Reach Benchmark
            </div>
            <p className="text-xs text-[#adb3b7]">
              {testDone && avgNatural !== null && avgShift !== null
                ? `Result: Bottom Arc ${avgNatural}ms vs Top Corner ${avgShift}ms (+${Math.max(0, avgShift - avgNatural)}ms faster inside thumb zone)`
                : testActive
                  ? `Tap glowing target #${testIndex + 1} (${BENCHMARK_TARGETS[testIndex].label}) inside phone`
                  : "Measure your real latency between the bottom dock and upper opposite corner."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleStartTest}
            className="tm-press min-h-[42px] px-4 py-2 rounded-xl bg-[#ff7235] hover:bg-[#ff834d] text-[#08090a] text-xs font-mono font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors cursor-pointer"
          >
            {testDone ? (
              <>
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Run Again
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                {testActive ? "Restart" : "Start Reach Test"}
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
