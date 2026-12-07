import React, { useState } from "react";

// Shows /headshot.jpg when it exists, otherwise a CR monogram.
// To use a photo, add frontend/public/headshot.jpg (square works best).
export default function Headshot({ size = 112 }) {
  const [failed, setFailed] = useState(false);
  const style = { width: size, height: size };

  if (!failed) {
    return (
      <img
        src="/headshot.jpg"
        alt="Chris Roberts"
        width={size}
        height={size}
        style={style}
        className="rounded-full object-cover border border-line"
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      style={{ ...style, fontSize: size * 0.4 }}
      className="flex items-center justify-center rounded-full bg-accent font-extrabold tracking-tightish text-page"
    >
      CR
    </div>
  );
}
