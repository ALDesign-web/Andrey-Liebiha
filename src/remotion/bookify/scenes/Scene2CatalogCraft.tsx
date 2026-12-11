import React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { AnimatedCursor, CursorWaypoint } from "../../kinetix/components/AnimatedCursor";
import { BookifyStageBackdrop } from "../components/BookifyStageBackdrop";
import { BookifyBrowserWindow } from "../components/BookifyBrowserWindow";
import { BookifyBookCard } from "../components/BookifyBookCard";
import { BOOKIFY_ASSETS, BOOKIFY_COLORS, BOOKIFY_FONTS } from "../tokens";

const CATALOG_CURSOR_WAYPOINTS: readonly CursorWaypoint[] = [
  { frame: 98, x: 960, y: 420 },
  { frame: 130, x: 1317, y: 440 }, // Hover over Andy Warhol card
  { frame: 168, x: 1317, y: 706 }, // Move to Add to cart button
  { frame: 230, x: 1317, y: 706 }, // Hold during click
];

/**
 * Scene 2: Symmetrical straight-on (0deg) New Arrivals catalog row
 * with cohesive book glide entrance and Figma hover -> pressed states.
 */
export const Scene2CatalogCraft: React.FC = () => {
  const frame = useCurrentFrame();

  // Strictly centered (camX = 0) gentle vertical settle so all 4 cards remain balanced
  const rigScale = interpolate(frame, [0, 70, 155, 290], [1.0, 1.0, 1.05, 1.04], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const camY = interpolate(frame, [0, 70, 155, 290], [0, 0, -16, -12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const cartCount = frame >= 186 ? 1 : 0;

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
          name="Bookify Catalog Stage"
          style={{
            position: "relative",
            width: 1540,
            height: 900,
            translate: `0px ${camY}px`,
            scale: rigScale,
          }}
        >
          <BookifyBrowserWindow
            url="bookify.com.ua/books/art-and-design"
            activeNav="BOOKS"
            cartCount={cartCount}
          >
            <div
              style={{
                padding: "34px 64px",
                display: "flex",
                flexDirection: "column",
                gap: 24,
                fontFamily: BOOKIFY_FONTS.sans,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    fontSize: 38,
                    fontWeight: 500,
                    letterSpacing: "0.015em",
                    color: BOOKIFY_COLORS.textPrimary,
                  }}
                >
                  NEW ARRIVALS
                </div>
                <span
                  style={{
                    fontFamily: BOOKIFY_FONTS.mono,
                    fontSize: 13,
                    color: BOOKIFY_COLORS.textSecondary,
                  }}
                >
                  Art &amp; Photography · Curated Editions
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: 44,
                }}
              >
                <BookifyBookCard
                  coverSrc={BOOKIFY_ASSETS.helmutCover}
                  author="Helmut Newton."
                  title="Berlin, Berlin"
                  price="₴ 470"
                  enterFrame={0}
                />
                <BookifyBookCard
                  coverSrc={BOOKIFY_ASSETS.baileyCover}
                  author="David Bailey"
                  title="Eighties"
                  price="₴ 400"
                  enterFrame={5}
                />
                <BookifyBookCard
                  coverSrc={BOOKIFY_ASSETS.britishIslesCover}
                  author="British Isles 1900"
                  title="A Portrait in Colour"
                  price="₴ 600"
                  enterFrame={10}
                />
                <BookifyBookCard
                  coverSrc={BOOKIFY_ASSETS.warholCover}
                  author="Steve Schapiro"
                  title="Andy Warhol"
                  price="₴ 600"
                  enterFrame={15}
                  hoverFrame={128}
                  pressFrame={184}
                />
              </div>
            </div>
          </BookifyBrowserWindow>

          <AnimatedCursor
            waypoints={CATALOG_CURSOR_WAYPOINTS}
            clickFrames={[182]}
            fadeInRange={[98, 114]}
            fadeOutRange={[246, 268]}
          />
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
