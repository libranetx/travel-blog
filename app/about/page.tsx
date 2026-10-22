import type { Metadata } from "next";
import { User, Compass, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about the person behind Stories from My Journey.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
      {/* Hero */}
      <div className="flex items-center gap-4 mb-10">
        <div className="h-12 w-12 rounded-2xl gradient-brand flex items-center justify-center text-white flex-shrink-0">
          <User className="h-6 w-6" aria-hidden />
        </div>
        <div>
          <h1 className="font-display text-4xl font-bold text-foreground">About Me</h1>
          <p className="text-muted">The person behind the stories</p>
        </div>
      </div>

      {/* Content card */}
      <div className="rounded-2xl bg-surface border border-border p-8 sm:p-12 space-y-8">
        <div className="flex items-start gap-4">
          <Compass className="h-5 w-5 text-brand flex-shrink-0 mt-1" aria-hidden />
          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-2">The Journey</h2>
            <p className="text-muted leading-relaxed">
              This page will share the story of who I am and why I travel. Content coming soon
              — I&apos;ll be adding my personal bio, favourite destinations, and travel philosophy here.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <Heart className="h-5 w-5 text-green flex-shrink-0 mt-1" aria-hidden />
          <div>
            <h2 className="font-display text-xl font-bold text-foreground mb-2">Why I Write</h2>
            <p className="text-muted leading-relaxed">
              Stories, tips, and honest guides for fellow travellers. No fluff — just real
              experiences from the road.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
