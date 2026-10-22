"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "./Header";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        aria-hidden
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        ref={menuRef}
        role="dialog"
        aria-label="Navigation menu"
        aria-modal="true"
        className={cn(
          "fixed top-0 right-0 z-50 h-full w-72 max-w-[85vw]",
          "bg-surface border-l border-border shadow-xl",
          "flex flex-col transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <span className="font-display font-bold text-lg text-foreground">
            Menu
          </span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="h-9 w-9 rounded-full flex items-center justify-center text-muted hover:text-foreground hover:bg-surface-raised transition-all duration-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <ul className="space-y-1" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg",
                    "text-foreground font-medium text-sm",
                    "hover:bg-surface-raised hover:text-brand transition-all duration-150"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer CTA */}
        <div className="px-6 py-5 border-t border-border">
          <Link
            href="/contact"
            onClick={onClose}
            className={cn(
              "block w-full text-center py-3 px-4 rounded-lg font-medium text-sm",
              "gradient-brand text-white",
              "hover:opacity-90 transition-opacity duration-200"
            )}
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </>
  );
}
