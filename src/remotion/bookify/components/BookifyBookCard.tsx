import React from "react";
import { Easing, Img, interpolate, useCurrentFrame } from "remotion";
import { BOOKIFY_COLORS, BOOKIFY_FONTS } from "../tokens";

export interface BookifyBookCardProps {
  coverSrc: string;
  author: string;
  title: string;
  price: string;
  /** Stagger entrance frame */
  enterFrame?: number;
  /** Frame when card transitions into hover state (button reveals) */
  hoverFrame?: number;
  /** Frame when Add to cart transitions into pressed black fill state */
  pressFrame?: number;
}

/**
 * Grounded Bookify Catalog Card combining 119:70 + 106:24 (hover) + 116:31 (pressed).
 */
export const BookifyBookCard: React.FC<BookifyBookCardProps> = ({
  coverSrc,
  author,
  title,
  price,
  enterFrame = 0,
  hoverFrame,
  pressFrame,
}) => {
  const frame = useCurrentFrame();

  const enterProgress = interpolate(frame, [enterFrame, enterFrame + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const enterOpacity = interpolate(enterProgress, [0, 1], [0.55, 1]);
  const enterScale = interpolate(enterProgress, [0, 1], [0.985, 1]);

  const hoverProgress =
    hoverFrame !== undefined
      ? interpolate(frame, [hoverFrame, hoverFrame + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        })
      : 0;

  const isPressed = pressFrame !== undefined && frame >= pressFrame;
  const pressBump =
    pressFrame !== undefined
      ? interpolate(frame, [pressFrame - 2, pressFrame + 3, pressFrame + 12], [1, 0.95, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        })
      : 1;

  return (
    <div
      style={{
        width: 316,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        opacity: enterOpacity,
        translate: `0px ${(1 - enterProgress) * 26}px`,
        scale: enterScale,
        fontFamily: BOOKIFY_FONTS.sans,
      }}
    >
      {/* Cover Frame */}
      <div
        style={{
          width: 316,
          height: 396,
          borderRadius: 22,
          overflow: "hidden",
          backgroundColor: BOOKIFY_COLORS.surfaceGallery,
          boxShadow:
            hoverProgress > 0.1
              ? `0 20px 44px rgba(0, 0, 0, ${0.14 * hoverProgress})`
              : "0 4px 14px rgba(0, 0, 0, 0.05)",
          scale: 1 + hoverProgress * 0.015,
        }}
      >
        <Img
          src={coverSrc}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Author + Title + Price */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>
        <div
          style={{
            fontSize: 22,
            fontWeight: 400,
            lineHeight: 1.15,
            color: BOOKIFY_COLORS.textPrimary,
          }}
        >
          {author}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <span
            style={{
              fontSize: 18.5,
              fontWeight: 500,
              color: BOOKIFY_COLORS.textPrimary,
            }}
          >
            {title}
          </span>
          <span
            style={{
              fontSize: 22,
              fontWeight: 500,
              fontVariantNumeric: "tabular-nums",
              color: BOOKIFY_COLORS.textPrimary,
              whiteSpace: "nowrap",
            }}
          >
            {price}
          </span>
        </div>
      </div>

      {/* Hover / Pressed Add to Cart Button (106:23 -> 116:39) */}
      <div
        style={{
          height: 44,
          borderRadius: 12,
          border: isPressed
            ? "1px solid #000000"
            : `1px solid ${BOOKIFY_COLORS.textCharcoal}`,
          backgroundColor: isPressed ? "#000000" : "transparent",
          color: isPressed ? "#FFFFFF" : BOOKIFY_COLORS.textPrimary,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
          fontWeight: isPressed ? 500 : 300,
          opacity: hoverProgress,
          translate: `0px ${(1 - hoverProgress) * 10}px`,
          scale: pressBump,
        }}
      >
        {isPressed ? "Added to cart ✓" : "Add to cart"}
      </div>
    </div>
  );
};
