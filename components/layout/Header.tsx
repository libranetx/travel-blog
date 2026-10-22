"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Compass } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileMenu } from "./MobileMenu";

export const NAV_LINKS = [
  { href: "/",            label: "Home" },
  { href: "/blog",        label: "Stories" },
  { href: "/destinations",label: "Destinations" },
  { href: "/categories",  label: "Categories" },
  { href: "/about",       label: "About" },
  { href: "/contact",     label: "Contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-30 w-full transition-all duration-300",
          scrolled
            ? "bg-surface/90 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
              aria-label="Stories from My Journey – Home"
            >
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg",
                  "gradient-brand text-white",
                  "group-hover:scale-105 transition-transform duration-200"
                )}
              >
                <Compass className="h-4.5 w-4.5" aria-hidden />
              </div>
              <span className="hidden sm:block font-display font-bold text-lg leading-tight">
                <span className="gradient-text">Stories</span>{" "}
                <span className="text-foreground text-sm font-medium">from My Journey</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150",
                      isActive
                        ? "text-brand bg-brand/10"
                        : "text-muted hover:text-foreground hover:bg-surface-raised"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
              <ThemeToggle />

              {/* Mobile menu trigger */}
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                className={cn(
                  "md:hidden h-9 w-9 rounded-full flex items-center justify-center",
                  "bg-surface-raised border border-border",
                  "text-muted hover:text-foreground hover:bg-surface-overlay",
                  "transition-all duration-200"
                )}
              >
                <Menu className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
