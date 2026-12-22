"use client";

import { useEffect, useRef } from "react";
import { weave, type Cloth } from "./button-fabric";

/** The hero's cloth, full size, in the closing section's own violets: from its
 *  ground (--ground, 30% of the violet in the ink) to its violet, dimmed. It
 *  holds the corner, then lets the gradient through, well before its edges;
 *  the wear frays the way out. */
const CLOTH: Cloth = {
  scale: 1,
  see: true,
  dye: `
  const vec3 INK = vec3(.067, .063, .086);  // --color-ink
  vec3 color = mix(mix(INK, violet, .24), mix(INK, violet, .5), smoothstep(-.1, .5, light));
  color = mix(color, mix(INK, violet, .84), smoothstep(.45, 1.1, light));
  vec2 d = p / size;
  float hold = 1. - smoothstep(.2, .94, length(d) + .05 * wear);
  gl_FragColor = vec4(color, 1.) * hold;`,
};

/** The cloth in the closing section's top left corner. Without WebGL or
 *  JavaScript, or with reduced motion (globals.css), the bare gradient. */
export function ClosingFabric() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let stop: (() => void) | undefined;
    const start = () => {
      stop = weave(box.current!, CLOTH);
    };
    // Never before the page itself.
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      stop?.();
    };
  }, []);
  return <div className="closing-fabric" ref={box} aria-hidden="true" />;
}
