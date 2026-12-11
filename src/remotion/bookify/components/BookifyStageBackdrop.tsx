import React from "react";
import { AbsoluteFill } from "remotion";
import { BOOKIFY_COLORS } from "../tokens";

interface BookifyStageBackdropProps {
  accent?: "warm" | "neutral";
}

/**
 * Clean obsidian gallery stage with subtle warm editorial depth behind the crisp light storefront.
 */
export const BookifyStageBackdrop: React.FC<BookifyStageBackdropProps> = ({
  accent = "warm",
}) => {
  const warmOpacity = accent === "warm" ? 0.08 : 0.045;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BOOKIFY_COLORS.stageBg,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Subtle architectural dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          opacity: 0.4,
        }}
      />

      {/* Warm top-right gallery glow */}
      <div
        style={{
          position: "absolute",
          top: -280,
          right: -180,
          width: 960,
          height: 960,
          borderRadius: "9999px",
          background: `radial-gradient(circle, rgba(255, 114, 53, ${warmOpacity}) 0%, transparent 65%)`,
        }}
      />

      {/* Soft bottom-left cool counterbalance */}
      <div
        style={{
          position: "absolute",
          bottom: -260,
          left: -200,
          width: 880,
          height: 880,
          borderRadius: "9999px",
          background:
            "radial-gradient(circle, rgba(255, 255, 255, 0.04) 0%, transparent 65%)",
        }}
      />

      {/* Studio vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 86% 82% at 50% 50%, transparent 56%, rgba(0, 0, 0, 0.62) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
