import React from "react";
import { Composition } from "remotion";
import { histoires } from "./episodes";
import { Short, calculateShortMetadata } from "./Short";
import { FPS } from "./timing";

export const Root: React.FC = () => (
  <>
    {histoires.map((h) => (
      <Composition
        key={h.id}
        id={h.id}
        component={Short}
        fps={FPS}
        width={1080}
        height={1920}
        durationInFrames={300}
        defaultProps={{ id: h.id, traduction: true, voix: null }}
        calculateMetadata={calculateShortMetadata}
      />
    ))}
  </>
);
