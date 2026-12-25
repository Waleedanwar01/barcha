"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, siteConfig } from "../lib/site-data";
import Icon from "./icons";
import Logo from "./logo";

const links = [{ href: "/", label: "Home" }, ...navLinks];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuToggle = useRef(null);
  const header = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!header.current?.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        menuToggle.current?.focus();
      }
    }
    const desktop = window.matchMedia("(min-width: 900px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  return (
    <header ref={header} className="masthead">
      <div className="container masthead-row">
        <Logo onClick={() => setOpen(false)} />
        <div className="masthead-actions">
          <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary talk-link">
            Let&apos;s talk <Icon name="arrowUpRight" strokeWidth={2.15} />
          </Link>
          <button
            className="menu-toggle"
            type="button"
            ref={menuToggle}
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="site-nav"
          >
            <span />
            <span />
          </button>
        </div>
        <nav aria-label="Main" id="site-nav" className={open ? "site-nav expanded" : "site-nav"}>
          {links.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link key={href} href={href} onClick={() => setOpen(false)}
                aria-current={active ? (pathname === href ? "page" : "location") : undefined}>
                {label}
                {active && (
                  <svg className="pen-line" viewBox="0 0 100 13" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 9Q37 -1 98 5C75 5 43 7 19 11" />
                  </svg>
                )}
              </Link>
            );
          })}
          <a className="menu-email" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </nav>
      </div>
    </header>
  );
}
