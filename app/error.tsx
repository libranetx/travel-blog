"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, ArrowLeft } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to error tracking service in production
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="h-16 w-16 rounded-2xl bg-error/10 flex items-center justify-center text-error mb-6">
        <AlertTriangle className="h-8 w-8" aria-hidden />
      </div>
      <h1 className="font-display text-3xl font-bold text-foreground mb-2">
        Something went wrong
      </h1>
      <p className="text-muted max-w-sm mb-8 leading-relaxed">
        An unexpected error occurred. You can try again or head back to safety.
        {error.digest && (
          <span className="block mt-2 text-xs text-subtle font-mono">
            Error ID: {error.digest}
          </span>
        )}
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm gradient-brand text-white hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200"
        >
          <RefreshCw className="h-4 w-4" aria-hidden />
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-surface-raised border border-border text-foreground hover:bg-surface-overlay hover:-translate-y-0.5 transition-all duration-200"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Go Home
        </Link>
      </div>
    </div>
  );
}
