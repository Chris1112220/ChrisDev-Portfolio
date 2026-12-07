import React from "react";
import links from "../data/links";

export default function ProfileButtons({ className = "", variant = "secondary" }) {
  const cls = variant === "primary" ? "btn-primary" : "btn-secondary";
  return (
    <>
      <a href={links.linkedin} target="_blank" rel="noreferrer" className={`${cls} ${className}`}>
        LinkedIn
      </a>
      {links.resume && (
        <a href={links.resume} target="_blank" rel="noreferrer" download className={`${cls} ${className}`}>
          Resume
        </a>
      )}
    </>
  );
}
