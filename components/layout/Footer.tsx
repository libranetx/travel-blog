import Link from "next/link";
import { Compass, Globe, X, Camera, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { CurrentYear } from "@/components/ui/CurrentYear";

const FOOTER_LINKS = {
  "Explore": [
    { href: "/blog",         label: "All Stories" },
    { href: "/destinations", label: "Destinations" },
    { href: "/categories",   label: "Categories" },
  ],
  "Connect": [
    { href: "/about",   label: "About Me" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

const SOCIAL_LINKS = [
  { href: "https://twitter.com",   label: "Twitter / X", Icon: X },
  { href: "https://instagram.com", label: "Instagram",   Icon: Camera },
  { href: "https://github.com",    label: "GitHub",      Icon: Globe },
  { href: "mailto:hello@example.com", label: "Email",    Icon: Mail },
] as const;

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main footer grid */}
        <div className="py-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 group w-fit">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-brand text-white group-hover:scale-105 transition-transform duration-200">
                <Compass className="h-4.5 w-4.5" aria-hidden />
              </div>
              <span className="font-display font-bold text-lg">
                <span className="gradient-text">Stories</span>{" "}
                <span className="text-foreground text-sm font-medium">from My Journey</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted leading-relaxed">
              Personal travel stories, destination guides, and tips from a passionate
              explorer. One journey at a time.
            </p>
            {/* Social links */}
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "h-9 w-9 rounded-full flex items-center justify-center",
                    "bg-surface-raised border border-border text-muted",
                    "hover:text-brand hover:border-brand hover:scale-105",
                    "transition-all duration-200"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-subtle mb-4">
                {heading}
              </h3>
              <ul className="space-y-3">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-muted hover:text-foreground hover:translate-x-0.5 inline-block transition-all duration-150"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-subtle">
          <p>© <CurrentYear /> Stories from My Journey. All rights reserved.</p>
          <Link
            href="/admin"
            className="hover:text-muted transition-colors duration-150"
            aria-label="Admin login"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
