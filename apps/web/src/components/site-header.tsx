"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/engineering", label: "Engineering" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header">
      <div className="site-shell header-inner">
        <Link
          aria-label="Rajnish Raj home"
          className="brand"
          href="/"
          onClick={() => setMenuOpen(false)}
        >
          <span aria-hidden="true" className="brand-mark">
            RR
          </span>
          <span>Rajnish Raj</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="primary-nav"
          data-open={menuOpen}
          id="primary-navigation"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setMenuOpen(false);
              menuToggleRef.current?.focus();
            }
          }}
        >
          {links.map((link) => (
            <Link
              aria-current={
                pathname === link.href || pathname.startsWith(`${link.href}/`)
                  ? "page"
                  : undefined
              }
              className="nav-link"
              href={link.href}
              key={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          className="header-contact"
          data-analytics-event="cta_click"
          data-analytics-label="contact"
          href="/contact"
        >
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </Link>

        <button
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          className="menu-toggle"
          ref={menuToggleRef}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>
  );
}
