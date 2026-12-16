import React from "react";
import PipelineVisual from "./PipelineVisual";
import ZoomableImage from "./ZoomableImage";

export default function ProjectVisual({ visual }) {
  if (!visual) return null;
  if (visual.type === "image") {
    return (
      <div className="mb-5 overflow-hidden rounded-xl border border-line bg-page">
        <ZoomableImage
          src={visual.src}
          alt={visual.alt}
          width={visual.width}
          height={visual.height}
          loading="lazy"
          decoding="async"
          className="block w-full h-auto"
        />
      </div>
    );
  }
  if (visual.type === "pipeline") {
    return <PipelineVisual steps={visual.steps} label={visual.alt} />;
  }
  return null;
}
