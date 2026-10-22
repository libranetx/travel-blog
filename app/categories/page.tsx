import { Tag } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse travel stories by category.",
};

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <Tag className="h-6 w-6 text-brand" aria-hidden />
          <h1 className="font-display text-4xl font-bold text-foreground">Categories</h1>
        </div>
        <p className="text-muted">Find stories by travel style.</p>
      </div>

      {/* Populated in Phase 3 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-28 rounded-2xl skeleton" aria-hidden />
        ))}
      </div>
    </div>
  );
}
