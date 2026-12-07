import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { usePageTitle } from "../hooks";

export default function NotFound() {
  usePageTitle("Page not found | Chris Roberts");
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.appendChild(meta);
    return () => document.head.removeChild(meta);
  }, []);

  return (
    <div className="max-w-xl mx-auto text-center py-12">
      <p className="section-kicker">Error 404</p>
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tightish leading-[1.1]">Page not found</h1>
      <p className="text-lg text-muted mt-5 leading-relaxed">
        That page does not exist or has moved. Here are two places to start.
      </p>
      <div className="flex flex-wrap justify-center gap-4 mt-10">
        <Link to="/" className="btn-primary">Back to home</Link>
        <Link to="/projects" className="btn-secondary">See my projects</Link>
      </div>
    </div>
  );
}
