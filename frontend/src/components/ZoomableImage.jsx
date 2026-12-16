import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Wraps a diagram or screenshot in a button. Click or tap opens a full-screen
// lightbox. Esc, the Close button, or a click outside the image closes it.
export default function ZoomableImage({ src, alt, width, height, loading, decoding, className = "", wrapperClassName = "" }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "Tab") {
        // Only the Close button is focusable inside the dialog.
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const trigger = triggerRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      trigger?.focus();
    };
  }, [open, close]);

  return (
    <>
      <button
        type="button"
        ref={triggerRef}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`Enlarge image: ${alt}`}
        className={`group relative block w-full cursor-zoom-in text-left ${wrapperClassName}`}
      >
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={decoding}
          className={className}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 rounded-md border border-line bg-page/85 px-2 py-1 text-[11px] font-medium text-muted opacity-90 group-hover:text-ink"
        >
          Tap to enlarge
        </span>
      </button>
      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            onClick={close}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 sm:p-8"
          >
            <button
              type="button"
              ref={closeRef}
              onClick={close}
              aria-label="Close enlarged image"
              className="absolute right-3 top-3 sm:right-5 sm:top-5 rounded-lg border border-line bg-surface px-3 py-2 text-sm font-medium text-ink hover:border-accent"
            >
              Close
            </button>
            <div
              onClick={close}
              className="flex max-h-full w-full max-w-full items-center justify-center overflow-auto pt-10"
            >
              <img
                src={src}
                alt={alt}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[88vh] max-w-full cursor-zoom-out object-contain"
                style={{ width: "auto", height: "auto" }}
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
