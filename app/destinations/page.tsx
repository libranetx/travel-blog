import { MapPin } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Explore travel stories organized by destination.",
};

export default function DestinationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <MapPin className="h-6 w-6 text-brand" aria-hidden />
          <h1 className="font-display text-4xl font-bold text-foreground">Destinations</h1>
        </div>
        <p className="text-muted">Stories organized by where I&apos;ve been.</p>
      </div>

      {/* Populated in Phase 3 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-2xl overflow-hidden aspect-[4/3] skeleton" aria-hidden />
        ))}
      </div>
    </div>
  );
}
