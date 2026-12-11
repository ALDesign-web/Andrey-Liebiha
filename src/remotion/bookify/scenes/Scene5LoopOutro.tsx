import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { BookifyStageBackdrop } from "../components/BookifyStageBackdrop";
import { BookifyBrowserWindow } from "../components/BookifyBrowserWindow";
import { BookifyPreorderCard } from "../components/BookifyPreorderCard";
import { BOOKIFY_ASSETS, BOOKIFY_COLORS, BOOKIFY_FONTS } from "../tokens";

/**
 * Scene 5: Symmetrical straight-on (0deg) pull-back matching Scene 1's clean storefront.
 */
export const Scene5LoopOutro: React.FC = () => {
  const frame = useCurrentFrame();

  const rigScale = interpolate(frame, [0, 105], [1.05, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const camY = interpolate(frame, [0, 105], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const brandOpacity =
    interpolate(frame, [40, 70], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) *
    interpolate(frame, [165, 198], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <AbsoluteFill>
      <BookifyStageBackdrop accent="warm" />

      <AbsoluteFill
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Interactive.Div
          name="Bookify Outro Stage"
          style={{
            position: "relative",
            width: 1540,
            height: 900,
            translate: `0px ${camY}px`,
            scale: rigScale,
          }}
        >
          <BookifyBrowserWindow url="bookify.com.ua" cartCount={0}>
            <div
              style={{
                padding: "36px 64px",
                display: "flex",
                flexDirection: "column",
                gap: 34,
                fontFamily: BOOKIFY_FONTS.sans,
              }}
            >
              <BookifyPreorderCard animateProgress={false} />

              <div>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 500,
                    letterSpacing: "0.02em",
                    color: BOOKIFY_COLORS.textPrimary,
                    marginBottom: 20,
                  }}
                >
                  NEW ARRIVALS
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: 44,
                  }}
                >
                  {[
                    BOOKIFY_ASSETS.helmutCover,
                    BOOKIFY_ASSETS.baileyCover,
                    BOOKIFY_ASSETS.britishIslesCover,
                    BOOKIFY_ASSETS.warholCover,
                  ].map((coverSrc, idx) => (
                    <div
                      key={idx}
                      style={{
                        width: 316,
                        height: 224,
                        borderRadius: "22px 22px 0 0",
                        backgroundColor: BOOKIFY_COLORS.surfaceGallery,
                        overflow: "hidden",
                      }}
                    >
                      <Img
                        src={coverSrc}
                        style={{
                          width: "100%",
                          height: 396,
                          objectFit: "cover",
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </BookifyBrowserWindow>
        </Interactive.Div>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          bottom: 22,
          left: "50%",
          translate: "-50% 0px",
          opacity: brandOpacity,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 18px",
          borderRadius: 9999,
          backgroundColor: "rgba(18, 19, 22, 0.92)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "9999px",
            backgroundColor: BOOKIFY_COLORS.accentOrange,
          }}
        />
        <span
          style={{
            fontFamily: BOOKIFY_FONTS.sans,
            fontSize: 13.5,
            fontWeight: 600,
            color: "#FFFFFF",
          }}
        >
          Bookify
        </span>
        <span
          style={{
            fontFamily: BOOKIFY_FONTS.mono,
            fontSize: 11.5,
            color: "#adb3b7",
          }}
        >
          · Editorial Rebrand &amp; 45s Express CRO
        </span>
      </div>
    </AbsoluteFill>
  );
};
