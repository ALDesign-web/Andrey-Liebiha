import React from "react";
import { Img } from "remotion";
import { BOOKIFY_ASSETS, BOOKIFY_COLORS, BOOKIFY_FONTS } from "../tokens";

/**
 * Compact, faithful editorial footer grounded to Figma 119:140 (#F0F0F0, 4 columns).
 */
export const BookifyFooter: React.FC = () => {
  return (
    <footer
      style={{
        width: "100%",
        backgroundColor: BOOKIFY_COLORS.surfaceGallery,
        borderTop: "1px solid rgba(0, 0, 0, 0.08)",
        padding: "24px 64px 22px",
        fontFamily: BOOKIFY_FONTS.sans,
        color: BOOKIFY_COLORS.textPrimary,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 1.65fr 1.25fr 0.95fr",
          gap: 36,
          alignItems: "flex-start",
        }}
      >
        {/* Brand & Legal Address (119:186, 119:187) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Img
            src={BOOKIFY_ASSETS.logoSvg}
            style={{ width: 118, height: 30, objectFit: "contain" }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              fontSize: 12,
              fontWeight: 300,
              color: "#3D3D3D",
              lineHeight: 1.4,
            }}
          >
            <span>© 2025 BOOKIFY</span>
            <span>Dmytra Doroshenka St, 59</span>
          </div>
        </div>

        {/* About us (119:143 - 119:151) */}
        <div>
          <div
            style={{
              fontSize: 14.5,
              fontWeight: 500,
              color: BOOKIFY_COLORS.textLogo,
              marginBottom: 10,
            }}
          >
            About us
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 0.9fr",
              gap: "6px 18px",
              fontSize: 12.5,
              fontWeight: 300,
              color: BOOKIFY_COLORS.textPrimary,
            }}
          >
            <span>General Terms and Conditions</span>
            <span>Privacy Policy</span>
            <span>Shipping &amp; Returns</span>
            <span>Call me back</span>
            <span>Customer Service</span>
            <span>Help</span>
            <span>Personal account</span>
          </div>
        </div>

        {/* Contact (119:153 - 119:175) */}
        <div>
          <div
            style={{
              fontSize: 14.5,
              fontWeight: 500,
              color: BOOKIFY_COLORS.textLogo,
              marginBottom: 10,
            }}
          >
            Contact
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 7,
              fontSize: 12.5,
              fontWeight: 300,
              color: BOOKIFY_COLORS.textPrimary,
            }}
          >
            <span>Instagram · Telegram · TikTok · WhatsApp · Viber</span>
            <div
              style={{
                display: "flex",
                gap: 16,
                fontFamily: BOOKIFY_FONTS.mono,
                fontSize: 12,
                color: "#3D3D3D",
              }}
            >
              <span>096 656-86-76</span>
              <span>050 656-86-76</span>
            </div>
          </div>
        </div>

        {/* Categories (119:177 - 119:182) */}
        <div>
          <div
            style={{
              fontSize: 14.5,
              fontWeight: 500,
              color: BOOKIFY_COLORS.textLogo,
              marginBottom: 10,
            }}
          >
            Categories
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 5,
              fontSize: 12.5,
              fontWeight: 300,
              color: BOOKIFY_COLORS.textPrimary,
            }}
          >
            <span>Fiction</span>
            <span>Non-Fiction</span>
            <span>Kids</span>
            <span>Other</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
