"use client";

/** Renders the current year on the client to avoid prerender instability. */
export function CurrentYear() {
  return <>{new Date().getFullYear()}</>;
}
