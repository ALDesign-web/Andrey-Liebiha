"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, Cpu, Volume2, VolumeX, Waves, Zap } from "lucide-react";
import { RiveOrbBeacon } from "@/components/RiveOrbBeacon";
import { RiveSystemSwitch } from "@/components/RiveSystemSwitch";
import { playTactileSound, type TactileSoundVariant } from "@/lib/tactileAudio";
import { IPhoneProFrame } from "./IPhoneProFrame";

function IOSPrefToggle({
  checked,
  onChange,
  label,
  reducedMotion,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  reducedMotion: boolean | null;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full p-0.5 transition-colors border focus-visible:outline-none cursor-pointer ${
        checked ? "bg-[#ff7235] border-[#ffa043]/60" : "bg-[#232630] border-white/15"
      }`}
    >
      <motion.span
        layout={!reducedMotion}
        transition={
          reducedMotion ? { duration: 0.01 } : { type: "spring", stiffness: 520, damping: 32 }
        }
        className={`block w-4.5 h-4.5 rounded-full shadow bg-white ${
          checked ? "ml-auto" : "mr-auto"
        }`}
      />
    </button>
  );
}

type StateNodeId = "idle" | "hover" | "active" | "impulse";

const MATERIAL_TRIGGERS = [
  {
    id: "ivory" as const,
    label: "Ivory",
    src: "/projects/mahjong/tiles/tile_07_antique_ivory.webp",
  },
  {
    id: "jade" as const,
    label: "Jade",
    src: "/projects/mahjong/tiles/tile_01_imperial_jade.webp",
  },
  {
    id: "stone" as const,
    label: "Obsidian",
    src: "/projects/mahjong/tiles/tile_05_obsidian.webp",
  },
];

export function RiveStateMachineLab() {
  const shouldReduceMotion = useReducedMotion();
  const impulseTimerRef = useRef<number | null>(null);

  const [riveSwitchOn, setRiveSwitchOn] = useState(true);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [hapticEnabled, setHapticEnabled] = useState(true);

  const [orbTaps, setOrbTaps] = useState(0);
  const [orbHovered, setOrbHovered] = useState(false);
  const [impulseActive, setImpulseActive] = useState(false);
  const [hapticPulseKey, setHapticPulseKey] = useState(0);
  const [lastSoundVariant, setLastSoundVariant] = useState<string>("jade");

  const [eventLog, setEventLog] = useState<string[]>([
    "SM1.isOn -> true (system-switch.riv live)",
    "OrbBeacon.SM1 listening: isHovered, triggerTap",
    "CoreHaptics.engine armed (.rigid micro-impulse)",
  ]);

  useEffect(() => {
    return () => {
      if (impulseTimerRef.current) window.clearTimeout(impulseTimerRef.current);
    };
  }, []);

  const pushLog = (entry: string) => {
    setEventLog((prev) => [entry, ...prev].slice(0, 4));
  };

  const triggerDeviceFeedback = (sound: TactileSoundVariant, logLabel: string) => {
    playTactileSound(sound, sfxEnabled);
    setLastSoundVariant(sound);
    if (hapticEnabled) {
      setHapticPulseKey((k) => k + 1);
      setImpulseActive(true);
      if (impulseTimerRef.current) window.clearTimeout(impulseTimerRef.current);
      impulseTimerRef.current = window.setTimeout(() => setImpulseActive(false), 620);
    }
    pushLog(logLabel);
  };

  const handleRiveSwitchChange = (next: boolean) => {
    setRiveSwitchOn(next);
    triggerDeviceFeedback(
      next ? "toggle-on" : "toggle-off",
      `SM1.isOn -> ${next ? "true" : "false"} · Synced OLED Runtime`
    );
  };

  const handleOrbFire = () => {
    const nextCount = orbTaps + 1;
    setOrbTaps(nextCount);
    triggerDeviceFeedback("jade", `Orb.triggerTap() #${nextCount} · CoreHaptics.impact(.rigid)`);
  };

  const activeNode: StateNodeId = impulseActive
    ? "impulse"
    : riveSwitchOn
      ? "active"
      : orbHovered
        ? "hover"
        : "idle";

  const waveformHeights = impulseActive
    ? [14, 30, 42, 22, 36, 26, 16, 28, 12]
    : riveSwitchOn
      ? [8, 16, 22, 14, 20, 13, 10, 15, 8]
      : [4, 5, 4, 6, 4, 5, 4, 5, 4];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left: Dual Rive Runtime Playground, Handoff Specs & Live State Machine Inspector */}
      <div className="lg:col-span-7 space-y-5">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#ff8547]">
            Live Rive Runtimes &amp; Engineering Handoff
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#f2f5f1] mt-2 mb-2.5">
            Synchronized Rive state machines &amp; tactile audio.
          </h3>
          <p className="text-sm sm:text-base text-[#adb3b7] leading-relaxed">
            Real compiled <code className="text-[#e7ece5]">.riv</code> vector runtimes drive the
            iPhone Pro on the right at 60fps in under 15 KB. Flip the switch or tap the orb to
            inspect live state inputs, WebAudio acoustic synthesis, and Core Haptics response.
          </p>
        </div>

        {/* Production Handoff Value Strip */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-[#0a0b0e] border border-white/[0.07] p-3">
            <div className="text-[10px] font-mono text-[#adb3b7]">Vector Payload</div>
            <div className="text-sm font-mono font-semibold text-[#f2f5f1] mt-0.5 tabular-nums">
              ~14 KB .riv
            </div>
            <div className="text-[10px] font-mono text-emerald-400">vs ~2.4 MB video</div>
          </div>
          <div className="rounded-xl bg-[#0a0b0e] border border-white/[0.07] p-3">
            <div className="text-[10px] font-mono text-[#adb3b7]">State Machine</div>
            <div className="text-sm font-mono font-semibold text-[#ff8547] mt-0.5">
              SM1 Live
            </div>
            <div className="text-[10px] font-mono text-[#adb3b7]">isOn · triggerTap</div>
          </div>
          <div className="rounded-xl bg-[#0a0b0e] border border-white/[0.07] p-3">
            <div className="text-[10px] font-mono text-[#adb3b7]">GPU Budget</div>
            <div className="text-sm font-mono font-semibold text-[#f2f5f1] mt-0.5 tabular-nums">
              &lt; 0.4ms
            </div>
            <div className="text-[10px] font-mono text-[#adb3b7]">iOS · Android · Web</div>
          </div>
        </div>

        {/* Side-by-side Real Rive Interactive Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* Card 1: Real system-switch.riv */}
          <div className="rounded-2xl bg-[#0a0b0e] border border-white/[0.08] p-4 flex flex-col items-center justify-between gap-3">
            <div className="w-full flex items-center justify-between text-[11px] font-mono">
              <span className="text-[#adb3b7] inline-flex items-center gap-1.5">
                <Cpu className="w-3 h-3 text-[#ff7235]" aria-hidden="true" />
                system-switch.riv
              </span>
              <span className={riveSwitchOn ? "text-[#ff8547]" : "text-[#adb3b7]"}>
                isOn={String(riveSwitchOn)}
              </span>
            </div>
            <div
              className={`px-3 py-2 rounded-2xl border transition-colors ${
                riveSwitchOn
                  ? "bg-[#ff7235]/12 border-[#ff7235]/40 shadow-[0_0_24px_rgba(255,114,53,0.18)]"
                  : "bg-[#121316] border-white/10"
              }`}
            >
              <RiveSystemSwitch
                checked={riveSwitchOn}
                onChange={handleRiveSwitchChange}
                width={132}
                height={68}
              />
            </div>
            <span className="text-[11px] font-mono text-[#adb3b7]">
              Tap Rive Switch ({riveSwitchOn ? "Active" : "Standby"})
            </span>
          </div>

          {/* Card 2: Real orb-beacon.riv */}
          <div className="rounded-2xl bg-[#0a0b0e] border border-white/[0.08] p-4 flex flex-col items-center justify-between gap-3">
            <div className="w-full flex items-center justify-between text-[11px] font-mono">
              <span className="text-[#adb3b7] inline-flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-[#ff7235]" aria-hidden="true" />
                orb-beacon.riv
              </span>
              <span className="text-[#ff8547] tabular-nums">taps: {orbTaps}</span>
            </div>
            <button
              type="button"
              onPointerEnter={() => setOrbHovered(true)}
              onPointerLeave={() => setOrbHovered(false)}
              onClick={handleOrbFire}
              aria-label="Fire Rive orb beacon triggerTap input"
              className="w-20 h-20 rounded-2xl bg-[#121316] hover:bg-[#181a20] border border-white/10 hover:border-[#ff7235]/50 flex items-center justify-center transition-colors cursor-pointer"
            >
              <RiveOrbBeacon size={54} />
            </button>
            <span className="text-[11px] font-mono text-[#adb3b7]">
              Hover + tap to fire triggerTap
            </span>
          </div>
        </div>

        {/* Live State Graph Pills + Event Stream */}
        <div className="rounded-2xl bg-[#0a0b0e] border border-white/[0.08] p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#f2f5f1] inline-flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[#ff7235]" aria-hidden="true" />
              State Machine Graph
            </span>
            <span className="text-[11px] text-[#adb3b7]">Active Node: {activeNode}</span>
          </div>

          <div className="grid grid-cols-4 gap-1.5 text-[11px] font-mono text-center">
            {(
              [
                { id: "idle", label: "Idle" },
                { id: "hover", label: "Hover" },
                { id: "active", label: "isOn:true" },
                { id: "impulse", label: "Impulse" },
              ] as const
            ).map((node) => {
              const lit = activeNode === node.id;
              return (
                <div
                  key={node.id}
                  className={`py-2 px-1 rounded-lg border transition-colors ${
                    lit
                      ? "bg-[#ff7235]/20 border-[#ff7235] text-[#f2f5f1] font-semibold"
                      : "bg-[#121316] border-white/[0.06] text-[#adb3b7]"
                  }`}
                >
                  {node.label}
                </div>
              );
            })}
          </div>

          <div
            data-rive-event-log="true"
            className="pt-2 border-t border-white/[0.06] space-y-1 font-mono text-[11px]"
          >
            {eventLog.map((line, idx) => (
              <div
                key={`${idx}-${line}`}
                className={`truncate ${idx === 0 ? "text-[#ff8547]" : "text-[#adb3b7]/80"}`}
              >
                &gt; {line}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Edge-to-Edge Reactive iPhone Pro Audio-Haptic Engine */}
      <div className="lg:col-span-5 flex justify-center relative py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className={`w-[300px] h-[360px] rounded-full blur-2xl transition-opacity duration-500 ${
              riveSwitchOn || impulseActive ? "opacity-100" : "opacity-35"
            }`}
            style={{
              background:
                "radial-gradient(circle, rgba(255,114,53,0.16) 0%, rgba(16,185,129,0.05) 48%, transparent 72%)",
            }}
          />
        </div>

        <IPhoneProFrame
          islandState={impulseActive ? "haptic" : "idle"}
          islandLabel={impulseActive ? "Core Haptic" : undefined}
          hapticPulseKey={hapticPulseKey}
          statusBarTone="light"
          homeBarTone="light"
          className="relative z-10"
        >
          {/* Full-Bleed Edge-to-Edge Atmospheric Canvas Behind Dynamic Island & Home Bar */}
          <div
            className="relative flex-1 flex flex-col justify-between px-4 pt-12 pb-7 transition-colors duration-500"
            style={{
              background: impulseActive
                ? "radial-gradient(120% 60% at 50% 0%, rgba(255,114,53,0.34) 0%, #11131a 56%, #0b0d12 100%)"
                : riveSwitchOn
                  ? "radial-gradient(110% 55% at 50% 0%, rgba(255,114,53,0.2) 0%, #101218 52%, #0a0c10 100%)"
                  : "linear-gradient(180deg, #12141a 0%, #0a0b0f 100%)",
            }}
          >
            {/* Top Header + Live Taptic Oscilloscope Stage */}
            <div className="space-y-3">
              <div className="flex items-center justify-between pt-1">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#ff8547]">
                    Audio-Haptic Runtime
                  </div>
                  <h4 className="text-[16px] font-semibold text-[#f2f5f1]">
                    Tactile Engine
                  </h4>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/12 text-[10px] font-mono text-[#f2f5f1]">
                  {sfxEnabled ? (
                    <Volume2 className="w-3 h-3 text-[#ff7235]" aria-hidden="true" />
                  ) : (
                    <VolumeX className="w-3 h-3 text-[#adb3b7]" aria-hidden="true" />
                  )}
                  {sfxEnabled ? "Live" : "Muted"}
                </span>
              </div>

              {/* Reactive Oscilloscope Card */}
              <div className="rounded-2xl bg-black/35 backdrop-blur-md border border-white/[0.11] p-3.5">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#adb3b7] mb-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[#f2f5f1]">
                    <Waves className="w-3.5 h-3.5 text-[#ff7235]" aria-hidden="true" />
                    Taptic Waveform
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-[#ff7235]/15 text-[#ff8547]">
                    {lastSoundVariant}
                  </span>
                </div>
                <div className="h-12 flex items-center justify-center gap-2">
                  {waveformHeights.map((h, idx) => (
                    <motion.span
                      key={idx}
                      animate={{ height: shouldReduceMotion ? 10 : h }}
                      transition={{ type: "spring", stiffness: 460, damping: 20 }}
                      className={`w-1.5 rounded-full transition-colors ${
                        impulseActive
                          ? "bg-[#ff8547] shadow-[0_0_10px_rgba(255,114,53,0.7)]"
                          : riveSwitchOn
                            ? "bg-[#ff7235]/80"
                            : "bg-white/25"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Streamlined iOS Settings Rows */}
              <div className="rounded-2xl bg-white/[0.04] border border-white/[0.09] divide-y divide-white/[0.06] px-3">
                <div className="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-medium text-[#f2f5f1]">Rive Master Sync</div>
                    <div className="text-[10px] font-mono text-[#adb3b7]">SM1.isOn input</div>
                  </div>
                  <IOSPrefToggle
                    checked={riveSwitchOn}
                    onChange={handleRiveSwitchChange}
                    label="Sync Rive Master Runtime"
                    reducedMotion={shouldReduceMotion}
                  />
                </div>

                <div className="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-medium text-[#f2f5f1]">Acoustic Synth</div>
                    <div className="text-[10px] font-mono text-[#adb3b7]">WebAudio resonance</div>
                  </div>
                  <IOSPrefToggle
                    checked={sfxEnabled}
                    onChange={(next) => {
                      setSfxEnabled(next);
                      if (next) playTactileSound("toggle-on", true);
                      pushLog(`AudioEngine.sfx -> ${next ? "enabled" : "muted"}`);
                    }}
                    label="Toggle Phone Acoustic SFX"
                    reducedMotion={shouldReduceMotion}
                  />
                </div>

                <div className="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-medium text-[#f2f5f1]">Core Haptics</div>
                    <div className="text-[10px] font-mono text-[#adb3b7]">Shell micro-impulse</div>
                  </div>
                  <IOSPrefToggle
                    checked={hapticEnabled}
                    onChange={(next) => {
                      setHapticEnabled(next);
                      playTactileSound(next ? "toggle-on" : "toggle-off", sfxEnabled);
                      pushLog(`CoreHaptics.enabled -> ${next}`);
                    }}
                    label="Toggle Phone Core Haptics"
                    reducedMotion={shouldReduceMotion}
                  />
                </div>
              </div>
            </div>

            {/* Bottom 3D PBR Material Sound Deck (Safe-Area Above Floating Home Indicator) */}
            <div className="space-y-2 pt-2">
              <div className="text-[10px] font-mono text-[#adb3b7] flex items-center justify-between">
                <span>Tap Material for Sound + Haptic</span>
                <Zap className="w-3 h-3 text-[#ff7235]" aria-hidden="true" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {MATERIAL_TRIGGERS.map((mat) => (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() =>
                      triggerDeviceFeedback(mat.id, `MaterialTap.${mat.id}() -> Synth + Haptic`)
                    }
                    className="tm-press rounded-xl bg-white/[0.06] hover:bg-[#ff7235]/20 border border-white/[0.11] hover:border-[#ff7235]/55 p-2 flex flex-col items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <div className="relative w-8 h-10">
                      <Image
                        src={mat.src}
                        alt={mat.label}
                        fill
                        sizes="40px"
                        unoptimized
                        className="object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"
                      />
                    </div>
                    <span className="text-[10px] font-mono text-[#f2f5f1]">{mat.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </IPhoneProFrame>
      </div>
    </div>
  );
}
