import type { Metadata } from "next";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Stories",
  description: "Browse all travel stories, guides, and articles.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="h-6 w-6 text-brand" aria-hidden />
          <h1 className="font-display text-4xl font-bold text-foreground">All Stories</h1>
        </div>
        <p className="text-muted">Travel stories, guides, and honest tips from the road.</p>
      </div>

      {/* Populated in Phase 3 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-2xl bg-surface border border-border overflow-hidden">
            <div className="h-48 skeleton" aria-hidden />
            <div className="p-5 space-y-3">
              <div className="h-4 w-16 skeleton" aria-hidden />
              <div className="h-6 w-full skeleton" aria-hidden />
              <div className="h-4 w-3/4 skeleton" aria-hidden />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
