import React from "react";
import { Composition, Folder } from "remotion";
import { episodes } from "./episodes";
import { Episode, calculateEpisodeMetadata } from "./Episode";
import { FPS } from "./timeline";

export const Root: React.FC = () => (
  <>
    {episodes.map((ep) => (
      <Folder key={ep.id} name={ep.id}>
        {/* 9:16 for YouTube Shorts, Instagram Reels and TikTok */}
        <Composition
          id={`${ep.id}-vertical`}
          component={Episode}
          fps={FPS}
          width={1080}
          height={1920}
          durationInFrames={300}
          defaultProps={{ episodeId: ep.id, vertical: true, manifest: null }}
          calculateMetadata={calculateEpisodeMetadata}
        />
        {/* 16:9 for YouTube and Facebook */}
        <Composition
          id={`${ep.id}-horizontal`}
          component={Episode}
          fps={FPS}
          width={1920}
          height={1080}
          durationInFrames={300}
          defaultProps={{ episodeId: ep.id, vertical: false, manifest: null }}
          calculateMetadata={calculateEpisodeMetadata}
        />
      </Folder>
    ))}
  </>
);
