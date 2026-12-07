import React, { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import links_ from "../data/links";

const links = [
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-page text-ink flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-page"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="sticky top-0 z-10 border-b border-line/80 bg-page/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-4 sm:px-8 py-4">
          <Link to="/" className="text-base sm:text-xl font-bold tracking-tightish whitespace-nowrap shrink-0 mr-1 sm:mr-3">
            Chris Roberts
          </Link>
          <div className="flex items-center gap-2 sm:gap-6 text-[13px] sm:text-[15px] font-medium">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  isActive
                    ? "text-accent"
                    : "text-muted hover:text-ink transition-colors"
                }
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href={links_.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line px-2 sm:px-3 py-0.5 text-ink hover:border-accent hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
            {links_.resume && (
              <a
                href={links_.resume}
                target="_blank"
                rel="noreferrer"
                download
                className="rounded-full bg-accent px-3 py-0.5 font-semibold text-page hover:bg-accent-hover transition-colors"
              >
                Resume
              </a>
            )}
          </div>
        </div>
      </nav>

      <main id="main" className="flex-grow px-4 sm:px-8 py-12 sm:py-16">
        <Outlet />
      </main>

      <footer className="border-t border-line py-8 text-center text-sm text-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          © {new Date().getFullYear()} Chris Roberts
          <span className="mx-2 text-line">|</span>
          <a
            href={links_.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink transition-colors"
          >
            GitHub
          </a>
          <span className="mx-2 text-line">|</span>
          <a
            href={links_.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}
