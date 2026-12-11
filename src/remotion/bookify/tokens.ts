import { staticFile } from "remotion";

export const BOOKIFY_FPS = 60;
export const BOOKIFY_WIDTH = 1920;
export const BOOKIFY_HEIGHT = 1080;

export const BOOKIFY_COLORS = {
  stageBg: "#08090a",
  surfaceWhite: "#FFFFFF",
  surfaceGallery: "#F0F0F0",
  surfaceChrome: "#F7F7F7",
  progressTrack: "rgba(222, 222, 222, 0.8)",
  progressFill: "#3C3C43",
  borderForm: "#B0B0B0",
  borderSubtle: "rgba(0, 0, 0, 0.1)",
  textPrimary: "#000000",
  textCharcoal: "#333333",
  textLogo: "#3C3C3C",
  textSecondary: "#666666",
  textMuted: "#757575",
  textPlaceholder: "rgba(0, 0, 0, 0.35)",
  accentOrange: "#ff7235",
  emerald: "#10b981",
  starGold: "#F59E0B",
} as const;

export const BOOKIFY_FONTS = {
  sans: "Roboto, Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  mono: "'Source Code Pro', 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
} as const;

export const BOOKIFY_ASSETS = {
  logoSvg: staticFile("projects/bookify/figma-assets/3013-34.svg"),
  hitchcockCover: staticFile(
    "projects/bookify/figma-assets/771ab47fb43ff14aa8ec4283df30334674f165b7.png"
  ),
  helmutCover: staticFile(
    "projects/bookify/figma-assets/cb1ebd81305b085ea88b8b6109026481582a42ab.png"
  ),
  baileyCover: staticFile(
    "projects/bookify/figma-assets/38682e0d4f6b44d0aee6e630927707c929bb5b2b.png"
  ),
  britishIslesCover: staticFile(
    "projects/bookify/figma-assets/856f72f85cde1294e10dd1046e94cde91d9eb6b2.png"
  ),
  warholCover: staticFile(
    "projects/bookify/figma-assets/2584c8564105a8532125f63d00b218a086040a18.png"
  ),
  nytCover: staticFile(
    "projects/bookify/figma-assets/80fcf9151b6918d31292dc44b87e5118d73a319e.png"
  ),
  atlasMain: staticFile(
    "projects/bookify/figma-assets/e6cb794b6be996ea095cc0e3df38cb995d2ca57e.png"
  ),
  atlasSpread1: staticFile(
    "projects/bookify/figma-assets/e6cb794b6be996ea095cc0e3df38cb995d2ca57e.png"
  ),
  atlasSpread2: staticFile(
    "projects/bookify/figma-assets/4b1f8fe4da4b6a097895f9a0beedee789d3f7acd.png"
  ),
  atlasSpread3: staticFile(
    "projects/bookify/figma-assets/4cce26f0a897601db3e1a539084a942bb1ed37b3.png"
  ),
} as const;

export const BOOKIFY_SCENE_FRAMES = {
  scene1Hero: 270, // 4.5s
  scene2Catalog: 290, // 4.83s
  scene3Pdp: 300, // 5.0s
  scene4Checkout: 340, // 5.67s
  scene5Outro: 210, // 3.5s
} as const;

export const BOOKIFY_TRANSITION_FRAMES = {
  t12: 18,
  t23: 18,
  t34: 18,
  t45: 18,
} as const;

export const BOOKIFY_TOTAL_FRAMES =
  BOOKIFY_SCENE_FRAMES.scene1Hero +
  BOOKIFY_SCENE_FRAMES.scene2Catalog +
  BOOKIFY_SCENE_FRAMES.scene3Pdp +
  BOOKIFY_SCENE_FRAMES.scene4Checkout +
  BOOKIFY_SCENE_FRAMES.scene5Outro -
  BOOKIFY_TRANSITION_FRAMES.t12 -
  BOOKIFY_TRANSITION_FRAMES.t23 -
  BOOKIFY_TRANSITION_FRAMES.t34 -
  BOOKIFY_TRANSITION_FRAMES.t45; // 1338 frames (~22.3s at 60fps)
