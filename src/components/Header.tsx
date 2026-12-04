"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    if (href.startsWith("/#")) {
      return false;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/85 backdrop-blur-md">
      <Container className="py-3.5">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
            aria-label="Del IT and Web home"
          >
            <Image
              src="/images/icononly.png"
              alt="Del IT and Web"
              width={80}
              height={64}
              className="h-7 w-auto"
              priority
            />
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#111827]">
              Del IT+Web
            </span>
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-6 text-[15px] md:flex" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2",
                    active ? "font-medium text-[#0F766E]" : "text-[#4B5563] hover:text-[#111827]",
                  ].join(" ")}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Button
              href="/contact"
              variant="primary"
              analyticsEventName="cta_click"
              analyticsParams={{ location: "header", label: "primary" }}
            >
              Start a conversation
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm font-medium text-[#111827] transition-colors hover:bg-[#F8FAFC] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {menuOpen ? (
          <div id="mobile-nav" className="mt-4 space-y-1.5 border-t border-[#E5E7EB] pt-4 md:hidden">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "block rounded-md px-3 py-2 text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2",
                    active
                      ? "bg-[#F8FAFC] font-medium text-[#0F766E]"
                      : "text-[#4B5563] hover:bg-[#F8FAFC] hover:text-[#111827]",
                  ].join(" ")}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="pt-2" onClick={() => setMenuOpen(false)}>
              <Button
                href="/contact"
                variant="primary"
                className="w-full"
                analyticsEventName="cta_click"
                analyticsParams={{ location: "header", label: "primary" }}
              >
                Start a conversation
              </Button>
            </div>
          </div>
        ) : null}
      </Container>
    </header>
  );
}
