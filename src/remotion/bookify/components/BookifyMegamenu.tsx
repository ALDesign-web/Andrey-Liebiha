import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BOOKIFY_COLORS, BOOKIFY_FONTS } from "../tokens";

const NON_FICTION_COL_1 = [
  "Biography",
  "Personal Development",
  "Business",
  "Psychology",
  "Computer Science",
] as const;

const NON_FICTION_COL_2 = [
  "Science",
  "History",
  "Art and Design",
  "Philosophy",
  "Travel",
] as const;

const FICTION_COL_1 = [
  "Romance",
  "Dark Romance",
  "Fantasy",
  "Classic",
  "Thriller",
] as const;

const FICTION_COL_2 = [
  "Historical",
  "Sci-fi",
  "Horror",
  "Adventure",
] as const;

const KIDS_COL = [
  "Picture Books",
  "Early Readers",
  "Fairytales",
  "Educational",
  "Language Learning",
] as const;

const OTHER_COL = [
  "Notepads",
  "Magazines",
  "Sticky Notes",
  "Bookmarks",
  "English Books",
] as const;

interface BookifyMegamenuProps {
  openFrame: number;
  highlightedCategory?: string;
}

/**
 * Editorial Books megamenu grounded to Figma 116:30 (hoover header).
 * Category hover uses pure typographic weight transition (Light -> Bold) without boxes or borders.
 */
export const BookifyMegamenu: React.FC<BookifyMegamenuProps> = ({
  openFrame,
  highlightedCategory = "",
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [openFrame, openFrame + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  if (progress <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: "rgba(255, 255, 255, 0.98)",
        borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.12)",
        padding: "28px 64px 32px",
        opacity: progress,
        translate: `0px ${(1 - progress) * -12}px`,
        zIndex: 30,
        fontFamily: BOOKIFY_FONTS.sans,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.8fr 1.5fr 1fr 0.9fr",
          gap: 44,
        }}
      >
        {/* NON-FICTION */}
        <div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.06em",
              color: BOOKIFY_COLORS.textPrimary,
              marginBottom: 14,
              paddingBottom: 6,
              borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
            }}
          >
            NON-FICTION
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {NON_FICTION_COL_1.map((cat) => (
                <div
                  key={cat}
                  style={{
                    fontSize: 14,
                    lineHeight: "20px",
                    fontWeight: 300,
                    color: "#555555",
                  }}
                >
                  {cat}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {NON_FICTION_COL_2.map((cat) => {
                const isActive = cat === highlightedCategory;
                return (
                  <div
                    key={cat}
                    style={{
                      fontSize: 14,
                      lineHeight: "20px",
                      fontWeight: isActive ? 700 : 300,
                      color: isActive ? "#000000" : "#555555",
                    }}
                  >
                    {cat}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* FICTION */}
        <div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.06em",
              color: BOOKIFY_COLORS.textPrimary,
              marginBottom: 14,
              paddingBottom: 6,
              borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
            }}
          >
            FICTION
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {FICTION_COL_1.map((cat) => (
                <div
                  key={cat}
                  style={{
                    fontSize: 14,
                    lineHeight: "20px",
                    fontWeight: 300,
                    color: "#555555",
                  }}
                >
                  {cat}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {FICTION_COL_2.map((cat) => (
                <div
                  key={cat}
                  style={{
                    fontSize: 14,
                    lineHeight: "20px",
                    fontWeight: 300,
                    color: "#555555",
                  }}
                >
                  {cat}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* KIDS */}
        <div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.06em",
              color: BOOKIFY_COLORS.textPrimary,
              marginBottom: 14,
              paddingBottom: 6,
              borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
            }}
          >
            KIDS
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {KIDS_COL.map((cat) => (
              <div
                key={cat}
                style={{
                  fontSize: 14,
                  lineHeight: "20px",
                  fontWeight: 300,
                  color: "#555555",
                }}
              >
                {cat}
              </div>
            ))}
          </div>
        </div>

        {/* OTHER */}
        <div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.06em",
              color: BOOKIFY_COLORS.textPrimary,
              marginBottom: 14,
              paddingBottom: 6,
              borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
            }}
          >
            OTHER
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {OTHER_COL.map((cat) => (
              <div
                key={cat}
                style={{
                  fontSize: 14,
                  lineHeight: "20px",
                  fontWeight: 300,
                  color: "#555555",
                }}
              >
                {cat}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
