import React from "react";
import { Img } from "remotion";
import { BOOKIFY_ASSETS, BOOKIFY_COLORS, BOOKIFY_FONTS } from "../tokens";

interface BookifyBrowserWindowProps {
  children: React.ReactNode;
  url?: string;
  activeNav?: string;
  cartCount?: number;
  overlaySlot?: React.ReactNode;
}

const NAV_ITEMS = [
  "BOOKS",
  "TRENDY",
  "GIFTS",
  "BLOG",
  "SHIPPING",
  "ABOUT US",
] as const;

/**
 * Clean 1540x900 macOS-framed Bookify storefront browser window grounded to Figma 3013:25.
 */
export const BookifyBrowserWindow: React.FC<BookifyBrowserWindowProps> = ({
  children,
  url = "bookify.com.ua",
  activeNav,
  cartCount = 0,
  overlaySlot,
}) => {
  return (
    <div
      style={{
        width: 1540,
        height: 900,
        borderRadius: 20,
        backgroundColor: BOOKIFY_COLORS.surfaceWhite,
        border: "1px solid rgba(255, 255, 255, 0.16)",
        boxShadow:
          "0 45px 120px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.06)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        fontFamily: BOOKIFY_FONTS.sans,
        color: BOOKIFY_COLORS.textPrimary,
        position: "relative",
      }}
    >
      {/* Light macOS Title Chrome */}
      <div
        style={{
          height: 46,
          padding: "0 20px",
          backgroundColor: BOOKIFY_COLORS.surfaceChrome,
          borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, width: 180 }}>
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: "9999px",
              backgroundColor: "#ff5f57",
            }}
          />
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: "9999px",
              backgroundColor: "#febc2e",
            }}
          />
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: "9999px",
              backgroundColor: "#28c840",
            }}
          />
        </div>

        <div
          style={{
            height: 28,
            padding: "0 110px",
            borderRadius: 7,
            backgroundColor: "#FFFFFF",
            border: "1px solid rgba(0, 0, 0, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: BOOKIFY_FONTS.mono,
            fontSize: 12,
            color: BOOKIFY_COLORS.textSecondary,
          }}
        >
          {url}
        </div>

        <div style={{ width: 180 }} />
      </div>

      {/* Bookify Storefront Header (grounded to 3013:25) */}
      <header
        style={{
          height: 68,
          padding: "0 64px",
          backgroundColor: BOOKIFY_COLORS.surfaceWhite,
          borderBottom: "1px solid rgba(0, 0, 0, 0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          flexShrink: 0,
          zIndex: 20,
        }}
      >
        {/* Left Navigation */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            width: 520,
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item;
            return (
              <div
                key={item}
                style={{
                  position: "relative",
                  padding: "6px 0",
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: "0.02em",
                  color: isActive
                    ? BOOKIFY_COLORS.textPrimary
                    : BOOKIFY_COLORS.textCharcoal,
                }}
              >
                {item}
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: 0,
                      height: 2,
                      backgroundColor: BOOKIFY_COLORS.textPrimary,
                    }}
                  />
                )}
              </div>
            );
          })}
        </nav>

        {/* Center Official Exported SVG Logo (3013:34) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Img
            src={BOOKIFY_ASSETS.logoSvg}
            style={{
              width: 146,
              height: 37,
              objectFit: "contain",
            }}
          />
        </div>

        {/* Right Search + Locale + Cart Controls */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: 20,
            width: 520,
          }}
        >
          {/* Search Input */}
          <div
            style={{
              width: 248,
              height: 38,
              padding: "0 12px",
              borderRadius: 8,
              border: `1px solid ${BOOKIFY_COLORS.borderForm}`,
              backgroundColor: BOOKIFY_COLORS.surfaceWhite,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontSize: 13.5,
                fontWeight: 300,
                color: BOOKIFY_COLORS.textMuted,
              }}
            >
              Search
            </span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="#666666" strokeWidth="1.8" />
              <path
                d="M20 20L16.5 16.5"
                stroke="#666666"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <span
            style={{
              fontSize: 14,
              fontWeight: 300,
              color: BOOKIFY_COLORS.textPrimary,
              whiteSpace: "nowrap",
            }}
          >
            English | US
          </span>

          {/* Wishlist Heart */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 20.5C12 20.5 4 15.2 4 9.2C4 6.6 6 4.5 8.5 4.5C10.1 4.5 11.4 5.3 12 6.5C12.6 5.3 13.9 4.5 15.5 4.5C18 4.5 20 6.6 20 9.2C20 15.2 12 20.5 12 20.5Z"
              stroke="#000000"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>

          {/* Bag / Cart Icon with live badge */}
          <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 7H18L19 20H5L6 7Z"
                stroke="#000000"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M9 7V5.5C9 3.8 10.3 2.5 12 2.5C13.7 2.5 15 3.8 15 5.5V7"
                stroke="#000000"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            {cartCount > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: -7,
                  right: -9,
                  minWidth: 18,
                  height: 18,
                  padding: "0 4px",
                  borderRadius: "9999px",
                  backgroundColor: BOOKIFY_COLORS.accentOrange,
                  color: "#FFFFFF",
                  fontFamily: BOOKIFY_FONTS.mono,
                  fontSize: 10.5,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 6px rgba(255, 114, 53, 0.45)",
                }}
              >
                {cartCount}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Page Content */}
      <div
        style={{
          flex: 1,
          position: "relative",
          backgroundColor: BOOKIFY_COLORS.surfaceWhite,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
        {overlaySlot}
      </div>
    </div>
  );
};
