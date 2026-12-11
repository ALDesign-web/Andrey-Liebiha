"use client";

import React, { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play } from "lucide-react";
import type { ProjectHeroVideo } from "@/types/portfolio";

interface StudioMonitorMockupProps {
  video?: ProjectHeroVideo;
  fallbackImageSrc: string;
  fallbackAlt: string;
  onInspectFallback?: () => void;
}

/**
 * Architectural aluminum desktop display mockup (Apple Studio Display proportions)
 * housing a viewport-aware looping product video inside a crisp glass bezel.
 */
export function StudioMonitorMockup({
  video,
  fallbackImageSrc,
  fallbackAlt,
  onInspectFallback,
}: StudioMonitorMockupProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Sync reduced-motion media preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const reduced = mq.matches;
      setPrefersReducedMotion(reduced);
      if (reduced && videoRef.current) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Smart viewport playback: play only while visible to keep scroll performance crisp
  useEffect(() => {
    const el = videoRef.current;
    const host = stageRef.current;
    if (!video || !el || !host) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !prefersReducedMotion && !userPaused) {
          el.play().then(
            () => setIsPlaying(true),
            () => setIsPlaying(false)
          );
        } else {
          el.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, [video, prefersReducedMotion, userPaused]);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      setUserPaused(false);
      el.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false)
      );
    } else {
      setUserPaused(true);
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleFullscreen = () => {
    const target = screenRef.current ?? videoRef.current;
    if (!target) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      return;
    }
    target.requestFullscreen?.().catch(() => {});
  };

  return (
    <div ref={stageRef} className="relative mx-auto w-full max-w-[980px] select-none">
      {/* Soft ambient studio cast behind display */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-8 -top-6 bottom-12 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,23,24,0.11)_0%,rgba(20,23,24,0.03)_48%,transparent_72%)] blur-2xl"
      />

      {/* Display Chassis: brushed silver anodized aluminum outer shell */}
      <div
        className="relative z-10 rounded-[18px] sm:rounded-[26px] p-[3px] sm:p-[4.5px] shadow-[0_38px_85px_-22px_rgba(16,18,20,0.34),0_12px_28px_-10px_rgba(16,18,20,0.18)]"
        style={{
          background:
            "linear-gradient(145deg, #F4F5F4 0%, #D3D7D5 32%, #E8EAE9 58%, #B2B7B5 100%)",
        }}
      >
        {/* Inner precision dark obsidian glass bezel */}
        <div className="relative rounded-[15px] sm:rounded-[22px] bg-[#0B0C0D] p-[8px] sm:p-[14px] md:p-[18px] ring-1 ring-inset ring-white/[0.08]">
          {/* Subtle top webcam optical sensor */}
          <div
            aria-hidden="true"
            className="hidden sm:flex items-center justify-center absolute top-[6px] md:top-[8px] left-1/2 -translate-x-1/2 z-20"
          >
            <span className="w-[5px] h-[5px] rounded-full bg-[#1C2024] ring-1 ring-white/[0.08] flex items-center justify-center">
              <span className="w-[1.5px] h-[1.5px] rounded-full bg-[#3A4A5A]/70" />
            </span>
          </div>

          {/* Active 16:9 Display Panel */}
          <div
            ref={screenRef}
            className="relative w-full aspect-video rounded-[6px] sm:rounded-[8px] overflow-hidden bg-[#101214] group"
          >
            {video ? (
              <>
                <video
                  ref={videoRef}
                  src={video.src}
                  poster={video.poster}
                  autoPlay={!prefersReducedMotion}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={video.title ?? "Bookify interactive product reel inside desktop display"}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="w-full h-full object-cover block"
                />

                {/* Whisper-quiet studio playback controls on hover/focus */}
                <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-200">
                  <button
                    type="button"
                    onClick={togglePlayback}
                    aria-label={isPlaying ? "Pause monitor reel" : "Play monitor reel"}
                    className="tm-press min-h-[36px] min-w-[36px] px-3 rounded-full bg-[#111315]/82 backdrop-blur-md border border-white/15 text-[#F2F5F1] hover:border-white/35 flex items-center justify-center gap-1.5 text-[11px] font-mono transition-colors cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3 h-3" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3" aria-hidden="true" />
                        <span>Play</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleFullscreen}
                    aria-label="Open monitor reel in fullscreen"
                    className="tm-press min-h-[36px] min-w-[36px] rounded-full bg-[#111315]/82 backdrop-blur-md border border-white/15 text-[#F2F5F1] hover:border-white/35 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </>
            ) : (
              <button
                type="button"
                onClick={onInspectFallback}
                className="w-full h-full block cursor-pointer"
                aria-label={fallbackAlt}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={fallbackImageSrc}
                  alt={fallbackAlt}
                  className="w-full h-full object-cover object-top"
                />
              </button>
            )}

            {/* Ultra-subtle glass reflection across upper-left corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background:
                  "linear-gradient(126deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.015) 22%, transparent 42%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Machined Aluminum Stand Neck + Soft Studio Horizon Fade (Kfin Module 0 motif) */}
      <div aria-hidden="true" className="relative z-0 flex flex-col items-center -mt-[1px]">
        {/* Vertical brushed stand neck */}
        <div
          className="relative w-[19%] min-w-[88px] max-w-[164px] h-[54px] sm:h-[82px] md:h-[96px] overflow-hidden"
          style={{
            background:
              "linear-gradient(90deg, #BFC4C2 0%, #ECEEED 26%, #DCDFDA 54%, #F2F4F3 76%, #AEB3B1 100%)",
            clipPath: "polygon(6% 0%, 94% 0%, 100% 100%, 0% 100%)",
          }}
        >
          {/* Chin cast shadow onto aluminum neck */}
          <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-black/30 via-black/10 to-transparent" />
          {/* Soft mist fade dissolving bottom edge into studio floor */}
          <div className="absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-[#F5F4F2]/75 to-transparent" />
        </div>

        {/* Sculptural aluminum base foot + soft grounded shadow */}
        <div className="relative w-[34%] min-w-[168px] max-w-[300px] flex flex-col items-center -mt-[2px]">
          <div
            className="w-full h-[7px] sm:h-[9px] rounded-full shadow-[0_8px_22px_rgba(20,23,24,0.16)]"
            style={{
              background:
                "linear-gradient(180deg, #ECEEED 0%, #CFD3D1 60%, #A9AEAC 100%)",
            }}
          />
          <div className="w-[92%] h-[14px] -mt-1 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,23,24,0.18)_0%,transparent_72%)] blur-[4px]" />
        </div>
      </div>
    </div>
  );
}
