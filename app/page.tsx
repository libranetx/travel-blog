import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowRight, MapPin, BookOpen, Compass } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Stories from My Journey",
  description:
    "Personal travel stories, destination guides, and tips from a passionate explorer. One journey at a time.",
};

// ── Hero stat cards ──────────────────────────────────────
const STATS = [
  { icon: MapPin,    value: "40+",  label: "Countries" },
  { icon: BookOpen,  value: "100+", label: "Stories" },
  { icon: Compass,   value: "5+",   label: "Years Exploring" },
] as const;

// ── Category chips ────────────────────────────────────────
const CATEGORIES = [
  "Adventure", "Culture", "Food & Drink",
  "Budget Travel", "Luxury", "Solo Travel",
] as const;

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden py-24 sm:py-32"
        aria-label="Hero"
      >
        {/* Gradient background blobs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -right-32 h-[500px] w-[500px] rounded-full bg-brand/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full bg-green/10 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-[fade-in_0.6s_ease_forwards]">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-semibold text-brand mb-6">
              <Compass className="h-3.5 w-3.5" aria-hidden />
              Travel Journal
            </span>

            <h1 className="font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              <span className="gradient-text">Stories</span>{" "}
              <span className="text-foreground">from</span>
              <br />
              <span className="text-foreground">My Journey</span>
            </h1>

            <p className="mt-6 mx-auto max-w-2xl text-lg text-muted leading-relaxed">
              Personal travel stories, destination guides, and honest tips from
              years of exploring the world — one adventure at a time.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/blog"
                className={cn(
                  "inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm",
                  "gradient-brand text-white shadow-md hover:shadow-lg",
                  "hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0",
                  "transition-all duration-200"
                )}
              >
                Read Stories
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                href="/destinations"
                className={cn(
                  "inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm",
                  "bg-surface-raised border border-border text-foreground",
                  "hover:bg-surface-overlay hover:-translate-y-0.5 active:translate-y-0",
                  "transition-all duration-200"
                )}
              >
                <MapPin className="h-4 w-4" aria-hidden />
                Browse Destinations
              </Link>
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1 p-4 rounded-xl bg-surface-raised border border-border"
              >
                <Icon className="h-5 w-5 text-brand mb-1" aria-hidden />
                <span className="font-display font-bold text-2xl text-foreground">{value}</span>
                <span className="text-xs text-muted">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LATEST STORIES placeholder ───────────────────── */}
      <section className="py-16 bg-surface-raised/50" aria-label="Latest stories">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground">
                Latest Stories
              </h2>
              <p className="mt-1 text-muted text-sm">
                Fresh from the road
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:text-brand-dark transition-colors duration-150"
            >
              View all <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          {/* Placeholder cards — replaced in Phase 3 with real data */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-surface border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="h-48 skeleton" aria-hidden />
                <div className="p-5 space-y-3">
                  <div className="h-4 w-16 skeleton" aria-hidden />
                  <div className="h-6 w-full skeleton" aria-hidden />
                  <div className="h-4 w-3/4 skeleton" aria-hidden />
                  <div className="h-4 w-20 skeleton" aria-hidden />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-subtle">
            Content coming soon — publish your first story in the{" "}
            <Link href="/admin" className="text-brand hover:underline">admin panel</Link>.
          </p>
        </div>
      </section>

      {/* ── CATEGORIES ───────────────────────────────────── */}
      <section className="py-16" aria-label="Browse by category">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold text-foreground mb-2">
            Explore by Topic
          </h2>
          <p className="text-muted text-sm mb-10">
            Find stories that match your travel style
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat}
                href={`/categories/${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className={cn(
                  "px-5 py-2.5 rounded-full text-sm font-medium border",
                  "bg-surface border-border text-muted",
                  "hover:border-brand hover:text-brand hover:bg-brand/5",
                  "transition-all duration-200 hover:-translate-y-0.5"
                )}
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────── */}
      <section className="py-16 relative overflow-hidden" aria-label="Newsletter / CTA">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 gradient-brand opacity-90" />
        </div>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="font-display text-3xl font-bold mb-4">
            Ready to Explore?
          </h2>
          <p className="text-white/80 text-base mb-8 max-w-xl mx-auto">
            Dive into destination guides, travel tips, and honest stories from
            the road. No sign-up needed — just great content.
          </p>
          <Link
            href="/blog"
            className={cn(
              "inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm",
              "bg-white text-brand shadow-lg",
              "hover:bg-white/90 hover:-translate-y-0.5 active:translate-y-0",
              "transition-all duration-200"
            )}
          >
            Start Reading <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
