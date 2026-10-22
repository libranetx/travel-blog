import Link from "next/link";
import { Compass, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 – Page Not Found",
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="h-20 w-20 rounded-2xl gradient-brand flex items-center justify-center text-white mb-6">
        <Compass className="h-10 w-10" aria-hidden />
      </div>
      <h1 className="font-display text-6xl font-bold text-foreground mb-2">404</h1>
      <h2 className="font-display text-2xl font-semibold text-foreground mb-4">
        Lost on the road?
      </h2>
      <p className="text-muted max-w-sm mb-8 leading-relaxed">
        This page doesn&apos;t exist — maybe it was a detour, or maybe the URL took
        a wrong turn. Let&apos;s get you back on track.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm gradient-brand text-white hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to Home
      </Link>
    </div>
  );
}
