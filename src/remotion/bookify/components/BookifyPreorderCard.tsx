import React from "react";
import { Easing, Img, interpolate, useCurrentFrame } from "remotion";
import { BOOKIFY_ASSETS, BOOKIFY_COLORS, BOOKIFY_FONTS } from "../tokens";

interface BookifyPreorderCardProps {
  /** Animate progress bar from 72% -> 95% or render settled */
  animateProgress?: boolean;
}

/**
 * Editorial Preorder feature card grounded to Figma 119:211 (Alfred Hitchcock. The Complete Films).
 */
export const BookifyPreorderCard: React.FC<BookifyPreorderCardProps> = ({
  animateProgress = true,
}) => {
  const frame = useCurrentFrame();

  const progressRatio = animateProgress
    ? interpolate(frame, [14, 115], [0.72, 0.95], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      })
    : 0.95;

  const progressCount = Math.round(progressRatio * 100);

  return (
    <div
      style={{
        width: "100%",
        height: 416,
        borderRadius: 28,
        border: `1px solid ${BOOKIFY_COLORS.borderForm}`,
        backgroundColor: BOOKIFY_COLORS.surfaceWhite,
        overflow: "hidden",
        display: "flex",
        fontFamily: BOOKIFY_FONTS.sans,
      }}
    >
      {/* Left Cover Art */}
      <div
        style={{
          width: 318,
          height: "100%",
          flexShrink: 0,
          overflow: "hidden",
          backgroundColor: "#141414",
        }}
      >
        <Img
          src={BOOKIFY_ASSETS.hitchcockCover}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* Right Editorial Details */}
      <div
        style={{
          flex: 1,
          padding: "44px 52px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Top Row: Author + Title + Live Progress Bar */}
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 36,
              marginBottom: 24,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 400,
                  color: BOOKIFY_COLORS.textSecondary,
                  marginBottom: 8,
                }}
              >
                Ed. Paul Dunkan
              </div>
              <div
                style={{
                  fontSize: 38,
                  fontWeight: 500,
                  lineHeight: 1.05,
                  letterSpacing: "-0.025em",
                  color: BOOKIFY_COLORS.textPrimary,
                }}
              >
                Alfred Hitchcock. The Complete Films
              </div>
            </div>

            {/* Progress Bar (119:221) */}
            <div style={{ width: 230, flexShrink: 0, paddingTop: 4 }}>
              <div
                style={{
                  width: "100%",
                  height: 14,
                  borderRadius: 9999,
                  backgroundColor: BOOKIFY_COLORS.progressTrack,
                  overflow: "hidden",
                  marginBottom: 10,
                }}
              >
                <div
                  style={{
                    width: `${progressRatio * 100}%`,
                    height: "100%",
                    borderRadius: 9999,
                    backgroundColor: BOOKIFY_COLORS.progressFill,
                  }}
                />
              </div>
              <div
                style={{
                  fontFamily: BOOKIFY_FONTS.mono,
                  fontSize: 26,
                  fontWeight: 400,
                  fontVariantNumeric: "tabular-nums",
                  color: "rgba(102, 102, 102, 0.85)",
                }}
              >
                {progressCount}/100
              </div>
            </div>
          </div>

          <p
            style={{
              margin: 0,
              fontSize: 19,
              fontWeight: 400,
              lineHeight: 1.38,
              color: BOOKIFY_COLORS.textPrimary,
              maxWidth: 960,
            }}
          >
            Meet the inventor of modern horror. This complete guide to the Hitchcock
            canon is a movie buff’s dream: from his 1925 debut The Pleasure Garden
            to 1976’s swan song Family Plot, we trace the filmmaker’s entire life
            and career with insightful texts, photography, and illustrated cameos.
          </p>
        </div>

        {/* Bottom CTA */}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <div
            style={{
              height: 48,
              padding: "0 56px",
              borderRadius: 12,
              backgroundColor: BOOKIFY_COLORS.textCharcoal,
              color: "#EEEEEE",
              fontSize: 18,
              fontWeight: 500,
              letterSpacing: "0.28em",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            PREORDER
          </div>
        </div>
      </div>
    </div>
  );
};
