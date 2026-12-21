"use client";

import { useEffect } from "react";

/** Gives each métier block its own height, `--height`, which CSS cannot know:
 *  the block is held by its foot while the next one covers it (globals.css). */
export function HoldSheets() {
  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const { target, borderBoxSize } of entries) (target as HTMLElement).style.setProperty("--height", `${borderBoxSize[0].blockSize}px`);
    });
    document.querySelectorAll(".sheets .sheet").forEach((sheet) => observer.observe(sheet));
    return () => observer.disconnect();
  }, []);
  return null;
}
