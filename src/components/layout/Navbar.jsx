"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, site } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function handleMobileNavClick(event) {
    const href = event.currentTarget.getAttribute("href") ?? "";
    setOpen(false);
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        window.requestAnimationFrame(() => target.focus({ preventScroll: true }));
      }
    } else {
      toggleRef.current?.focus();
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        scrolled ? "border-rule bg-paper/90 backdrop-blur-md" : "border-transparent bg-paper"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-4 md:h-[76px]">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="font-serif text-[1.35rem] leading-none tracking-[-0.01em] text-ink"
        >
          Fariz Alwasi
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="link-underline text-[0.9375rem] text-ink-soft hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="link-underline hidden items-center gap-1 text-[0.9375rem] text-ink md:inline-flex"
          >
            Email <ArrowUpRight aria-hidden="true" size={15} />
          </a>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-rule text-ink md:hidden"
          >
            {open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-rule bg-paper md:hidden">
          <nav aria-label="Mobile" className="shell flex flex-col gap-1 py-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNavClick}
                className="py-2 font-serif text-2xl text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`mailto:${site.email}`}
              onClick={handleMobileNavClick}
              className="link-underline mt-3 w-fit text-[0.9375rem] text-ink-soft"
            >
              {site.email}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
