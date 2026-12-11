"use client";

import React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";

interface CleanBookifyViewportProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  hoverZoom?: boolean;
  className?: string;
}

/**
 * Surgically trims the baked-in 74px dark macOS chrome bar and 5-9px outer border
 * from Bookify's 1600x1341 capture assets so only crisp, edge-to-edge #FFFFFF UI renders.
 */
export function CleanBookifyViewport({
  src,
  alt,
  width = 1600,
  height = 1341,
  priority = false,
  hoverZoom = false,
  className = "",
}: CleanBookifyViewportProps) {
  return (
    <div
      className={`relative w-full aspect-[1584/1256] overflow-hidden bg-white select-none ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        unoptimized
        className={`absolute -top-[6.05%] -left-[0.4%] w-[101.1%] max-w-none h-auto block ${
          hoverZoom
            ? "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.012]"
            : ""
        }`}
      />
    </div>
  );
}

interface BookifyBrowserFrameProps {
  src: string;
  alt: string;
  url: string;
  width?: number;
  height?: number;
  priority?: boolean;
  /** Visual chrome theme: 'dark' for obsidian portfolio shell, 'light' for editorial plates */
  chrome?: "dark" | "light";
  /** Elevation shadow preset depending on host surface */
  elevation?: "dark" | "light";
  /** Optional click handler turns the entire frame into an accessible inspect button */
  onInspect?: () => void;
  inspectLabel?: string;
  /** Optional footer slot rendered flush inside the single outer border radius */
  footer?: React.ReactNode;
  className?: string;
}

/**
 * Single-radius browser window framing trimmed Bookify screenshots cleanly.
 * Uses Safari-safe GPU clipping (`isolate [transform:translateZ(0)]`) to prevent
 * nested corner artifacts or WebKit hover-scale corner bleed.
 */
export function BookifyBrowserFrame({
  src,
  alt,
  url,
  width = 1600,
  height = 1341,
  priority = false,
  chrome = "dark",
  elevation = "dark",
  onInspect,
  inspectLabel,
  footer,
  className = "",
}: BookifyBrowserFrameProps) {
  const isDarkChrome = chrome === "dark";

  const frameChromeClasses = isDarkChrome
    ? "bg-[#14161A] border border-white/[0.11] hover:border-[#ff7235]/45"
    : "bg-white ring-1 ring-black/[0.08]";

  const shadowClasses =
    elevation === "dark"
      ? "shadow-[0_28px_70px_-18px_rgba(0,0,0,0.68)]"
      : "shadow-[0_20px_55px_-20px_rgba(20,23,24,0.18)]";

  const headerClasses = isDarkChrome
    ? "bg-[#17191E] border-b border-white/[0.08]"
    : "bg-[#F7F7F7] border-b border-black/[0.07]";

  const dotClasses = isDarkChrome ? "bg-white/[0.16]" : "bg-[#D8DBD9]";

  const urlPillClasses = isDarkChrome
    ? "text-[#A7ADB1] bg-white/[0.04] border border-white/[0.07]"
    : "text-[#6E7371] bg-white border border-black/[0.06]";

  const innerContent = (
    <>
      {/* Single unified browser titlebar */}
      <div className={`flex items-center justify-between gap-3 px-3.5 sm:px-4 h-9 ${headerClasses}`}>
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className={`w-2.5 h-2.5 rounded-full ${dotClasses}`} />
          <span className={`w-2.5 h-2.5 rounded-full ${dotClasses}`} />
          <span className={`w-2.5 h-2.5 rounded-full ${dotClasses}`} />
        </div>

        <span
          className={`text-[11px] font-mono truncate max-w-[66%] px-3 py-0.5 rounded-full ${urlPillClasses}`}
        >
          {url}
        </span>

        {onInspect ? (
          <span
            className={`inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.1em] transition-colors shrink-0 ${
              isDarkChrome
                ? "text-[#A7ADB1] group-hover:text-[#ff7235]"
                : "text-[#6E7371] group-hover:text-[#141718]"
            }`}
          >
            <Maximize2 className="w-3 h-3" aria-hidden="true" />
            <span className="hidden sm:inline">Zoom</span>
          </span>
        ) : (
          <span className="w-8 shrink-0" aria-hidden="true" />
        )}
      </div>

      {/* Trimmed crisp UI viewport flush to outer radius */}
      <CleanBookifyViewport
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        hoverZoom={Boolean(onInspect)}
      />

      {footer}
    </>
  );

  const sharedContainerClasses = `isolate [transform:translateZ(0)] rounded-2xl overflow-hidden transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${frameChromeClasses} ${shadowClasses} ${className}`;

  if (onInspect) {
    return (
      <button
        type="button"
        onClick={onInspect}
        aria-label={inspectLabel ?? `Inspect ${alt} fullscreen`}
        className={`group block w-full text-left hover:-translate-y-0.5 cursor-pointer ${sharedContainerClasses}`}
      >
        {innerContent}
      </button>
    );
  }

  return <div className={`w-full ${sharedContainerClasses}`}>{innerContent}</div>;
}
