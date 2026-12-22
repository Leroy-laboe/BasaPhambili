"use client";

import type { ReactNode } from "react";

export const PLAY_DEMO = "basaphambili:play-demo";

/** Scrolls to the phone and plays the verification demo on it. */
export function WatchDemoLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a href="#verification" className={className} onClick={() => window.dispatchEvent(new Event(PLAY_DEMO))}>
      {children}
    </a>
  );
}
