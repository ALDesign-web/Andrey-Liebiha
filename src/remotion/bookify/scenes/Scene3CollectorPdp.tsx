import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { AnimatedCursor, CursorWaypoint } from "../../kinetix/components/AnimatedCursor";
import { BookifyStageBackdrop } from "../components/BookifyStageBackdrop";
import { BookifyBrowserWindow } from "../components/BookifyBrowserWindow";
import { BOOKIFY_ASSETS, BOOKIFY_COLORS, BOOKIFY_FONTS } from "../tokens";

const PDP_CURSOR_WAYPOINTS: readonly CursorWaypoint[] = [
  { frame: 48, x: 420, y: 380 },
  { frame: 84, x: 140, y: 451 }, // Thumbnail 2 (interior Baroque map spread)
  { frame: 120, x: 140, y: 451 },
  { frame: 166, x: 140, y: 651 }, // Thumbnail 3 (archival binding macro)
  { frame: 210, x: 140, y: 651 },
];

const THUMBNAILS = [
  { id: 0, src: BOOKIFY_ASSETS.atlasSpread1, label: "Slipcase Cover" },
  { id: 1, src: BOOKIFY_ASSETS.atlasSpread2, label: "Gold-Heightened Map" },
  { id: 2, src: BOOKIFY_ASSETS.atlasSpread3, label: "Collector Spread" },
] as const;

/**
 * Scene 3: Straight-on (0deg) Atlas Maior Collector Product Detail Page
 * with interactive thumbnail switching and macro spread inspection.
 */
export const Scene3CollectorPdp: React.FC = () => {
  const frame = useCurrentFrame();

  const activeThumbIdx = frame >= 174 ? 2 : frame >= 92 ? 1 : 0;

  // Symmetrical subtle push (camX = 0) keeping full spread + editorial copy centered
  const rigScale = interpolate(frame, [0, 85, 220, 300], [1.0, 1.05, 1.06, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const camY = interpolate(frame, [0, 85, 220, 300], [0, -8, -10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Subtle inspection zoom inside main gallery stage after thumbnail clicks
  const spreadInspectionScale =
    activeThumbIdx === 0
      ? 1.0
      : activeThumbIdx === 1
        ? interpolate(frame, [92, 168], [1.0, 1.07], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.22, 1, 0.36, 1),
          })
        : interpolate(frame, [174, 280], [1.0, 1.08], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.22, 1, 0.36, 1),
          });

  const activeMainSrc = THUMBNAILS[activeThumbIdx].src;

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
          name="Bookify PDP Gallery Stage"
          style={{
            position: "relative",
            width: 1540,
            height: 900,
            translate: `0px ${camY}px`,
            scale: rigScale,
          }}
        >
          <BookifyBrowserWindow
            url="bookify.com.ua/books/atlas-maior-1665"
            activeNav="BOOKS"
            cartCount={1}
          >
            <div
              style={{
                padding: "28px 64px",
                display: "flex",
                flexDirection: "column",
                gap: 22,
                fontFamily: BOOKIFY_FONTS.sans,
              }}
            >
              {/* Breadcrumbs (138:416) */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 13,
                  fontWeight: 300,
                  color: BOOKIFY_COLORS.textSecondary,
                }}
              >
                <span>Home</span>
                <span>&gt;</span>
                <span>Books</span>
                <span>&gt;</span>
                <span>Classics</span>
                <span>&gt;</span>
                <span style={{ color: BOOKIFY_COLORS.textPrimary, fontWeight: 400 }}>
                  Joan Blaeu. Atlas Maior of 1665
                </span>
              </div>

              {/* 2-Column Product Hero (138:425) */}
              <div style={{ display: "flex", gap: 46, alignItems: "flex-start" }}>
                {/* Left Gallery: 3 Thumbnails + Main Stage */}
                <div style={{ display: "flex", gap: 20, width: 710, flexShrink: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 18,
                      width: 152,
                    }}
                  >
                    {THUMBNAILS.map((thumb, idx) => {
                      const isActive = idx === activeThumbIdx;
                      return (
                        <div
                          key={thumb.id}
                          style={{
                            width: 152,
                            height: 182,
                            borderRadius: 16,
                            overflow: "hidden",
                            backgroundColor: BOOKIFY_COLORS.surfaceGallery,
                            border: isActive
                              ? "2px solid #000000"
                              : "1px solid rgba(0, 0, 0, 0.08)",
                            boxShadow: isActive
                              ? "0 8px 20px rgba(0, 0, 0, 0.12)"
                              : "none",
                          }}
                        >
                          <Img
                            src={thumb.src}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* Main Spread Inspection Stage */}
                  <div
                    style={{
                      width: 538,
                      height: 582,
                      borderRadius: 20,
                      overflow: "hidden",
                      backgroundColor: BOOKIFY_COLORS.surfaceGallery,
                      border: "1px solid rgba(0, 0, 0, 0.08)",
                      position: "relative",
                    }}
                  >
                    <Img
                      src={activeMainSrc}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: activeThumbIdx === 0 ? "cover" : "contain",
                        padding: activeThumbIdx === 0 ? 0 : 18,
                        scale: spreadInspectionScale,
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: 14,
                        left: 14,
                        padding: "6px 12px",
                        borderRadius: 9999,
                        backgroundColor: "rgba(255, 255, 255, 0.92)",
                        border: "1px solid rgba(0, 0, 0, 0.1)",
                        fontFamily: BOOKIFY_FONTS.mono,
                        fontSize: 11.5,
                        color: BOOKIFY_COLORS.textPrimary,
                      }}
                    >
                      {THUMBNAILS[activeThumbIdx].label}
                    </div>
                  </div>
                </div>

                {/* Right Column: Title, Stars, Price, Description, Add to Cart */}
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: 582,
                    paddingTop: 4,
                  }}
                >
                  <div>
                    <h1
                      style={{
                        margin: "0 0 14px",
                        fontSize: 44,
                        fontWeight: 500,
                        lineHeight: 1.04,
                        letterSpacing: "-0.028em",
                        color: BOOKIFY_COLORS.textPrimary,
                      }}
                    >
                      Joan Blaeu. Atlas Maior Of 1665
                    </h1>

                    {/* Rating Row */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        marginBottom: 16,
                      }}
                    >
                      <div style={{ display: "flex", gap: 4 }}>
                        {[0, 1, 2, 3, 4].map((star) => (
                          <svg
                            key={star}
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill={star < 4 ? BOOKIFY_COLORS.starGold : "#E5E7EB"}
                          >
                            <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
                          </svg>
                        ))}
                      </div>
                      <span
                        style={{
                          fontSize: 18,
                          fontWeight: 500,
                          color: BOOKIFY_COLORS.textPrimary,
                        }}
                      >
                        4.5/5
                      </span>
                    </div>

                    {/* Price */}
                    <div
                      style={{
                        fontSize: 34,
                        fontWeight: 500,
                        fontVariantNumeric: "tabular-nums",
                        color: BOOKIFY_COLORS.textPrimary,
                        marginBottom: 18,
                      }}
                    >
                      $260
                    </div>

                    {/* Description (138:446) */}
                    <p
                      style={{
                        margin: 0,
                        fontSize: 16.5,
                        fontWeight: 400,
                        lineHeight: 1.55,
                        color: BOOKIFY_COLORS.textSecondary,
                      }}
                    >
                      Superlatives flounder in the face of Joan Blaeu’s Atlas Maior,
                      one of the most extravagant feats in the history of mapmaking.
                      Based on the Austrian National Library’s complete colored and
                      gold-heightened copy, reprinting 594 maps covering all
                      then-known continents.
                    </p>
                  </div>

                  {/* Specs Divider & Add to Cart Bar */}
                  <div>
                    <div
                      style={{
                        borderTop: "1px solid rgba(0, 0, 0, 0.1)",
                        paddingTop: 18,
                        marginBottom: 24,
                        display: "flex",
                        gap: 28,
                        fontFamily: BOOKIFY_FONTS.mono,
                        fontSize: 12.5,
                        color: BOOKIFY_COLORS.textSecondary,
                      }}
                    >
                      <span>Hardcover · 24.7 × 37.5 cm</span>
                      <span>512 pages · 4.27 kg</span>
                    </div>

                    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                      <div
                        style={{
                          width: 148,
                          height: 54,
                          borderRadius: 14,
                          backgroundColor: BOOKIFY_COLORS.surfaceGallery,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "0 20px",
                          fontSize: 22,
                          fontWeight: 500,
                        }}
                      >
                        <span>−</span>
                        <span>1</span>
                        <span>+</span>
                      </div>
                      <div
                        style={{
                          flex: 1,
                          height: 54,
                          borderRadius: 16,
                          backgroundColor: BOOKIFY_COLORS.textCharcoal,
                          color: "#FFFFFF",
                          fontSize: 20,
                          fontWeight: 900,
                          letterSpacing: "0.06em",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        ADD TO CART
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </BookifyBrowserWindow>

          <AnimatedCursor
            waypoints={PDP_CURSOR_WAYPOINTS}
            clickFrames={[90, 172]}
            fadeInRange={[48, 62]}
            fadeOutRange={[245, 268]}
          />
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
