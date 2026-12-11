import React from "react";
import { Composition, Folder } from "remotion";
import { BookifyVideo } from "./BookifyVideo";
import { FPS, TOTAL_FRAMES } from "./types";
import { KinetixShowcase } from "./kinetix/KinetixShowcase";
import { Scene1TelemetryStage } from "./kinetix/scenes/Scene1TelemetryStage";
import { Scene2MacroTelemetry } from "./kinetix/scenes/Scene2MacroTelemetry";
import { Scene3RoutingGraph } from "./kinetix/scenes/Scene3RoutingGraph";
import { Scene4BentoMicroUI } from "./kinetix/scenes/Scene4BentoMicroUI";
import { Scene5LoopOutro } from "./kinetix/scenes/Scene5LoopOutro";
import { BookifyShowcase } from "./bookify/BookifyShowcase";
import { Scene1EditorialHero } from "./bookify/scenes/Scene1EditorialHero";
import { Scene2CatalogCraft } from "./bookify/scenes/Scene2CatalogCraft";
import { Scene3CollectorPdp } from "./bookify/scenes/Scene3CollectorPdp";
import { Scene4ExpressCheckout } from "./bookify/scenes/Scene4ExpressCheckout";
import { Scene5LoopOutro as BookifyScene5LoopOutro } from "./bookify/scenes/Scene5LoopOutro";
import "../app/globals.css";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BookifyCaseStudy"
        component={BookifyVideo}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{}}
      />

      <Folder name="KinetixAI">
        <Composition
          id="KinetixShowcase"
          component={KinetixShowcase}
          durationInFrames={1302}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{}}
        />
        <Composition
          id="KinetixScene1Stage"
          component={Scene1TelemetryStage}
          durationInFrames={270}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{}}
        />
        <Composition
          id="KinetixScene2Macro"
          component={Scene2MacroTelemetry}
          durationInFrames={300}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{}}
        />
        <Composition
          id="KinetixScene3Routing"
          component={Scene3RoutingGraph}
          durationInFrames={270}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{}}
        />
        <Composition
          id="KinetixScene4Bento"
          component={Scene4BentoMicroUI}
          durationInFrames={330}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{}}
        />
        <Composition
          id="KinetixScene5Outro"
          component={Scene5LoopOutro}
          durationInFrames={210}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{}}
        />
      </Folder>

      <Folder name="Bookify">
        <Composition
          id="BookifyShowcase"
          component={BookifyShowcase}
          durationInFrames={1338}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{}}
        />
        <Composition
          id="BookifyScene1Hero"
          component={Scene1EditorialHero}
          durationInFrames={270}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{}}
        />
        <Composition
          id="BookifyScene2Catalog"
          component={Scene2CatalogCraft}
          durationInFrames={290}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{}}
        />
        <Composition
          id="BookifyScene3Pdp"
          component={Scene3CollectorPdp}
          durationInFrames={300}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{}}
        />
        <Composition
          id="BookifyScene4Checkout"
          component={Scene4ExpressCheckout}
          durationInFrames={340}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{}}
        />
        <Composition
          id="BookifyScene5Outro"
          component={BookifyScene5LoopOutro}
          durationInFrames={210}
          fps={60}
          width={1920}
          height={1080}
          defaultProps={{}}
        />
      </Folder>
    </>
  );
};
