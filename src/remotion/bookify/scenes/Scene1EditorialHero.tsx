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
import { BookifyPreorderCard } from "../components/BookifyPreorderCard";
import { BookifyMegamenu } from "../components/BookifyMegamenu";
import { BOOKIFY_ASSETS, BOOKIFY_COLORS, BOOKIFY_FONTS } from "../tokens";

const HERO_CURSOR_WAYPOINTS: readonly CursorWaypoint[] = [
  { frame: 108, x: 240, y: 210 },
  { frame: 138, x: 87, y: 80 }, // BOOKS nav item
  { frame: 156, x: 87, y: 80 },
  { frame: 202, x: 372, y: 242 }, // Art and Design (pure bold weight hover)
  { frame: 240, x: 372, y: 242 },
];

/**
 * Scene 1: Symmetrical straight-on (0deg) close-up & pull-out of Bookify storefront,
 * opening the 4-column Books megamenu with pure bold-weight hover on Art and Design.
 */
export const Scene1EditorialHero: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly centered pull-out (camX = 0) so frame never leans to one side
  const rigScale = interpolate(frame, [0, 115, 270], [1.24, 1.0, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.37, 0, 0.63, 1),
  });

  const camY = interpolate(frame, [0, 115, 270], [82, 0, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.37, 0, 0.63, 1),
  });

  const isMenuOpen = frame >= 145;
  const highlightedCategory = frame >= 190 ? "Art and Design" : "";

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
          name="Bookify Hero Stage"
          style={{
            position: "relative",
            width: 1540,
            height: 900,
            translate: `0px ${camY}px`,
            scale: rigScale,
          }}
        >
          <BookifyBrowserWindow
            url="bookify.com.ua"
            activeNav={isMenuOpen ? "BOOKS" : undefined}
            overlaySlot={
              isMenuOpen ? (
                <BookifyMegamenu
                  openFrame={145}
                  highlightedCategory={highlightedCategory}
                />
              ) : undefined
            }
          >
            <div
              style={{
                padding: "36px 64px",
                display: "flex",
                flexDirection: "column",
                gap: 34,
                fontFamily: BOOKIFY_FONTS.sans,
              }}
            >
              {/* Preorder Feature Card (119:211) */}
              <BookifyPreorderCard animateProgress />

              {/* Clean Portrait Book Covers matching Scene 2 */}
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

          <AnimatedCursor
            waypoints={HERO_CURSOR_WAYPOINTS}
            clickFrames={[214]}
            fadeInRange={[108, 122]}
            fadeOutRange={[246, 264]}
          />
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
