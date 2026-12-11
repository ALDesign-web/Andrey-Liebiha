import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import {
  BOOKIFY_COLORS,
  BOOKIFY_SCENE_FRAMES,
  BOOKIFY_TRANSITION_FRAMES,
} from "./tokens";
import { Scene1EditorialHero } from "./scenes/Scene1EditorialHero";
import { Scene2CatalogCraft } from "./scenes/Scene2CatalogCraft";
import { Scene3CollectorPdp } from "./scenes/Scene3CollectorPdp";
import { Scene4ExpressCheckout } from "./scenes/Scene4ExpressCheckout";
import { Scene5LoopOutro } from "./scenes/Scene5LoopOutro";

/**
 * Master Figma-grounded Bookify product showcase reel composed via TransitionSeries.
 */
export const BookifyShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BOOKIFY_COLORS.stageBg }}>
      <TransitionSeries>
        <TransitionSeries.Sequence
          name="01 Editorial Hero & Megamenu"
          durationInFrames={BOOKIFY_SCENE_FRAMES.scene1Hero}
        >
          <Scene1EditorialHero />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({
            durationInFrames: BOOKIFY_TRANSITION_FRAMES.t12,
          })}
        />

        <TransitionSeries.Sequence
          name="02 New Arrivals Hover & Cart"
          durationInFrames={BOOKIFY_SCENE_FRAMES.scene2Catalog}
        >
          <Scene2CatalogCraft />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({
            durationInFrames: BOOKIFY_TRANSITION_FRAMES.t23,
          })}
        />

        <TransitionSeries.Sequence
          name="03 Atlas Maior Spread Gallery"
          durationInFrames={BOOKIFY_SCENE_FRAMES.scene3Pdp}
        >
          <Scene3CollectorPdp />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({
            durationInFrames: BOOKIFY_TRANSITION_FRAMES.t34,
          })}
        />

        <TransitionSeries.Sequence
          name="04 Tabs & 45s Express Checkout"
          durationInFrames={BOOKIFY_SCENE_FRAMES.scene4Checkout}
        >
          <Scene4ExpressCheckout />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({
            durationInFrames: BOOKIFY_TRANSITION_FRAMES.t45,
          })}
        />

        <TransitionSeries.Sequence
          name="05 Seamless Outro"
          durationInFrames={BOOKIFY_SCENE_FRAMES.scene5Outro}
        >
          <Scene5LoopOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
