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
import { BookifyFooter } from "../components/BookifyFooter";
import { BOOKIFY_ASSETS, BOOKIFY_COLORS, BOOKIFY_FONTS } from "../tokens";

const CHECKOUT_CURSOR_WAYPOINTS: readonly CursorWaypoint[] = [
  { frame: 20, x: 310, y: 266 },
  { frame: 52, x: 770, y: 268 }, // Rating & Reviews tab
  { frame: 82, x: 770, y: 268 },
  { frame: 130, x: 1245, y: 268 }, // Purchase now tab
  { frame: 158, x: 1245, y: 268 },
  { frame: 268, x: 1316, y: 370 }, // BUY NOW button
  { frame: 318, x: 1316, y: 370 },
];

const REVIEWS = [
  {
    name: "Samantha D.",
    quote:
      "The book is massive and wonderfully printed, and is a great source of inspiration for archival design work.",
    date: "Posted on August 14, 2023",
  },
  {
    name: "Lora A.",
    quote:
      "Huge and beautifully crafted, with crisp gold-heightened plate details across every map folio.",
    date: "Posted on August 14, 2023",
  },
  {
    name: "Alexander P.",
    quote:
      "A truly impressive collector edition—large, well-printed, and delivered safely in two days.",
    date: "Posted on August 14, 2023",
  },
] as const;

const FULL_NAME_TARGET = "Andrii Liebiha";
const EMAIL_TARGET = "andrii@bookify.ua";
const PHONE_TARGET = "+380 67 420 18 90";

/**
 * Scene 4: Straight-on (0deg) Inline 3-Tab Switcher, 3-field 45s Express Checkout,
 * and grounded Bookify Footer (#F0F0F0, 119:140) visible cleanly at bottom.
 */
export const Scene4ExpressCheckout: React.FC = () => {
  const frame = useCurrentFrame();

  const activeTab = frame >= 140 ? 2 : frame >= 62 ? 1 : 0;

  const underlineLeft = interpolate(
    frame,
    [0, 62, 82, 140, 160],
    [0, 0, 470, 470, 942],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }
  );

  // Strictly centered subtle breath (camX = 0, camY = 0)
  const rigScale = interpolate(frame, [0, 140, 195, 340], [1.0, 1.0, 1.03, 1.02], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const nameChars = Math.floor(
    interpolate(frame, [156, 186], [0, FULL_NAME_TARGET.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const emailChars = Math.floor(
    interpolate(frame, [188, 218], [0, EMAIL_TARGET.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const phoneChars = Math.floor(
    interpolate(frame, [220, 250], [0, PHONE_TARGET.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const nameVal = FULL_NAME_TARGET.slice(0, nameChars);
  const emailVal = EMAIL_TARGET.slice(0, emailChars);
  const phoneVal = PHONE_TARGET.slice(0, phoneChars);

  const activeFieldIdx =
    frame >= 156 && frame <= 187
      ? 0
      : frame >= 188 && frame <= 219
        ? 1
        : frame >= 220 && frame <= 252
          ? 2
          : -1;

  const buyBtnScale = interpolate(frame, [278, 282, 290], [1, 0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isConfirmed = frame >= 284;
  const confirmOpacity = interpolate(frame, [284, 304], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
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
          name="Bookify Express Checkout Stage"
          style={{
            position: "relative",
            width: 1540,
            height: 900,
            scale: rigScale,
          }}
        >
          <BookifyBrowserWindow
            url="bookify.com.ua/books/atlas-maior-1665"
            activeNav="BOOKS"
            cartCount={isConfirmed ? 2 : 1}
          >
            {/* Upper Checkout Content */}
            <div
              style={{
                flex: 1,
                padding: "22px 64px 18px",
                display: "flex",
                flexDirection: "column",
                gap: 22,
                fontFamily: BOOKIFY_FONTS.sans,
                minHeight: 0,
              }}
            >
              {/* Compact Product Context Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 20px",
                  borderRadius: 14,
                  backgroundColor: BOOKIFY_COLORS.surfaceGallery,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div
                    style={{
                      width: 56,
                      height: 68,
                      borderRadius: 9,
                      overflow: "hidden",
                      backgroundColor: "#FFFFFF",
                      flexShrink: 0,
                    }}
                  >
                    <Img
                      src={BOOKIFY_ASSETS.atlasMain}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: BOOKIFY_FONTS.mono,
                        fontSize: 11,
                        color: BOOKIFY_COLORS.textSecondary,
                        marginBottom: 3,
                      }}
                    >
                      COLLECTOR EDITION · ZERO-REDIRECT CHECKOUT
                    </div>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 500,
                        color: BOOKIFY_COLORS.textPrimary,
                      }}
                    >
                      Joan Blaeu. Atlas Maior Of 1665
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontSize: 26,
                      fontWeight: 500,
                      fontVariantNumeric: "tabular-nums",
                      color: BOOKIFY_COLORS.textPrimary,
                    }}
                  >
                    $260
                  </div>
                  <div
                    style={{
                      fontFamily: BOOKIFY_FONTS.mono,
                      fontSize: 11.5,
                      color: BOOKIFY_COLORS.emerald,
                    }}
                  >
                    In Stock · Express 45s Flow
                  </div>
                </div>
              </div>

              {/* 3-Tab Navigation Bar */}
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    paddingBottom: 14,
                    borderBottom: "1.5px solid rgba(0, 0, 0, 0.1)",
                  }}
                >
                  {["Product Details", "Rating & Reviews", "Purchase now"].map(
                    (label, idx) => {
                      const isActive = idx === activeTab;
                      return (
                        <div
                          key={label}
                          style={{
                            textAlign: "center",
                            fontSize: 22,
                            fontWeight: isActive ? 500 : 400,
                            color: isActive
                              ? BOOKIFY_COLORS.textPrimary
                              : "rgba(0, 0, 0, 0.52)",
                          }}
                        >
                          {label}
                        </div>
                      );
                    }
                  )}
                </div>

                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: underlineLeft,
                    width: 470,
                    height: 3,
                    backgroundColor: "#000000",
                  }}
                />
              </div>

              {/* Tab 0: Product Details */}
              {activeTab === 0 && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 40,
                    paddingTop: 4,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 23,
                        fontWeight: 500,
                        marginBottom: 10,
                      }}
                    >
                      The finest atlas ever published
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 15.5,
                        lineHeight: 1.55,
                        color: BOOKIFY_COLORS.textSecondary,
                      }}
                    >
                      Completed in 1665, Atlas Maior was the largest and most
                      ambitious cartographic work of the 17th century—594 maps
                      spanning Arctica, Africa, Asia, Europe, and America.
                    </p>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 23,
                        fontWeight: 500,
                        marginBottom: 10,
                      }}
                    >
                      The authors
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 15.5,
                        lineHeight: 1.55,
                        color: BOOKIFY_COLORS.textSecondary,
                      }}
                    >
                      Joan Blaeu &amp; Peter van der Krogt · Hardcover, 24.7 × 37.5 cm,
                      4.27 kg, 512 archival pages · ISBN 978-3-8365-3803-9.
                    </p>
                  </div>
                </div>
              )}

              {/* Tab 1: Rating & Reviews */}
              {activeTab === 1 && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 20,
                  }}
                >
                  {REVIEWS.map((rev, idx) => {
                    const enter = interpolate(
                      frame,
                      [64 + idx * 7, 84 + idx * 7],
                      [0, 1],
                      {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                        easing: Easing.bezier(0.16, 1, 0.3, 1),
                      }
                    );
                    return (
                      <div
                        key={rev.name}
                        style={{
                          padding: "18px 20px",
                          borderRadius: 14,
                          border: "1px solid rgba(0, 0, 0, 0.1)",
                          backgroundColor: "#FFFFFF",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          gap: 10,
                          opacity: enter,
                          translate: `0px ${(1 - enter) * 14}px`,
                        }}
                      >
                        <div>
                          <div style={{ display: "flex", gap: 4, marginBottom: 8 }}>
                            {[0, 1, 2, 3, 4].map((s) => (
                              <svg
                                key={s}
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill={BOOKIFY_COLORS.starGold}
                              >
                                <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
                              </svg>
                            ))}
                          </div>
                          <div
                            style={{
                              fontSize: 16,
                              fontWeight: 500,
                              marginBottom: 6,
                            }}
                          >
                            {rev.name} ✓
                          </div>
                          <p
                            style={{
                              margin: 0,
                              fontSize: 13.5,
                              fontWeight: 300,
                              lineHeight: 1.45,
                              color: BOOKIFY_COLORS.textSecondary,
                            }}
                          >
                            “{rev.quote}”
                          </p>
                        </div>
                        <div
                          style={{
                            fontSize: 12,
                            color: BOOKIFY_COLORS.textMuted,
                          }}
                        >
                          {rev.date}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Tab 2: Purchase now — 3-Field Inline Express Checkout */}
              {activeTab === 2 && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                    paddingTop: 4,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 24,
                    }}
                  >
                    <div
                      style={{
                        flex: 1,
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: 18,
                      }}
                    >
                      {[
                        {
                          placeholder: "FULL NAME",
                          value: nameVal,
                          idx: 0,
                        },
                        {
                          placeholder: "E-MAIL",
                          value: emailVal,
                          idx: 1,
                        },
                        {
                          placeholder: "TELEPHONE NUMBER",
                          value: phoneVal,
                          idx: 2,
                        },
                      ].map((field) => {
                        const isFocused = activeFieldIdx === field.idx;
                        return (
                          <div
                            key={field.placeholder}
                            style={{
                              height: 52,
                              padding: "0 16px",
                              borderRadius: 8,
                              border: isFocused
                                ? "1.5px solid #000000"
                                : `1px solid ${BOOKIFY_COLORS.borderForm}`,
                              backgroundColor: BOOKIFY_COLORS.surfaceWhite,
                              display: "flex",
                              alignItems: "center",
                              fontSize: 14.5,
                              fontWeight: 500,
                              color: field.value
                                ? BOOKIFY_COLORS.textPrimary
                                : BOOKIFY_COLORS.textPlaceholder,
                              boxShadow: isFocused
                                ? "0 0 0 3px rgba(0, 0, 0, 0.06)"
                                : "none",
                            }}
                          >
                            <span>{field.value || field.placeholder}</span>
                            {isFocused && (
                              <span
                                style={{
                                  display: "inline-block",
                                  width: 1.5,
                                  height: 17,
                                  backgroundColor: "#000000",
                                  marginLeft: 2,
                                }}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div
                      style={{
                        width: 280,
                        height: 52,
                        borderRadius: 16,
                        backgroundColor: isConfirmed
                          ? BOOKIFY_COLORS.emerald
                          : BOOKIFY_COLORS.textCharcoal,
                        color: "#FFFFFF",
                        fontSize: 20,
                        fontWeight: 900,
                        letterSpacing: "0.04em",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        scale: buyBtnScale,
                      }}
                    >
                      {isConfirmed ? "CONFIRMED ✓" : "BUY NOW"}
                    </div>
                  </div>

                  {isConfirmed ? (
                    <div
                      style={{
                        padding: "14px 20px",
                        borderRadius: 12,
                        backgroundColor: "rgba(16, 185, 129, 0.08)",
                        border: "1px solid rgba(16, 185, 129, 0.3)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        opacity: confirmOpacity,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: "9999px",
                            backgroundColor: BOOKIFY_COLORS.emerald,
                            color: "#FFFFFF",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 14,
                            fontWeight: 700,
                          }}
                        >
                          ✓
                        </div>
                        <div>
                          <div
                            style={{
                              fontSize: 15,
                              fontWeight: 600,
                              color: BOOKIFY_COLORS.textPrimary,
                            }}
                          >
                            Order #BK-4509 Confirmed · Nova Poshta Express Dispatch
                          </div>
                          <div
                            style={{
                              fontSize: 12.5,
                              color: BOOKIFY_COLORS.textSecondary,
                            }}
                          >
                            Completed inline without leaving product context · 45s average checkout
                          </div>
                        </div>
                      </div>
                      <span
                        style={{
                          fontFamily: BOOKIFY_FONTS.mono,
                          fontSize: 12.5,
                          fontWeight: 600,
                          color: BOOKIFY_COLORS.emerald,
                        }}
                      >
                        5.8% CVR (+141.6%)
                      </span>
                    </div>
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontFamily: BOOKIFY_FONTS.mono,
                        fontSize: 12,
                        color: BOOKIFY_COLORS.textSecondary,
                      }}
                    >
                      <span>Zero-redirect inline flow · No forced account wall</span>
                      <span>Nova Poshta &amp; International Courier</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Grounded Bookify Footer (Figma 119:140) */}
            <BookifyFooter />
          </BookifyBrowserWindow>

          <AnimatedCursor
            waypoints={CHECKOUT_CURSOR_WAYPOINTS}
            clickFrames={[60, 138, 280]}
            fadeInRange={[20, 32]}
            fadeOutRange={[314, 334]}
          />
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
