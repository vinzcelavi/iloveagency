"use client";

import { useEffect, useRef } from "react";
import { weave, type Cloth } from "../../button-fabric";

/** The hero's cloth behind all the cards, each one a window with the colours and
 *  the light that applications.css gives it. The bright threads stay in that
 *  light: the header passes over the rest. */
function dye(cards: HTMLElement[], columns: number, gap: number): Cloth {
  const windows = cards.map((card, index) => {
    const style = getComputedStyle(card);
    const color = (name: string) => {
      const hex = parseInt(style.getPropertyValue(name).trim().slice(1), 16);
      return `vec3(${[hex >> 16, (hex >> 8) & 255, hex & 255].map((value) => (value / 255).toFixed(3))})`;
    };
    const share = (name: string) => (parseFloat(style.getPropertyValue(name)) / 100).toFixed(3);
    return `if (card < ${index}.5) {
    dark = ${color("--dark")}; mid = ${color("--mid")}; high = ${color("--light")};
    glow = (at - vec2(${share("--x")}, ${share("--y")})) / vec2(${share("--w")}, .42);
  }`;
  });
  return {
    scale: 1,
    dye: `
  const vec2 GRID = vec2(${columns}., ${Math.ceil(cards.length / columns)}.);
  vec2 cell = (size + ${gap.toFixed(1)}) / GRID, n = floor(p / cell);
  vec2 at = (p - n * cell) / (cell - ${gap.toFixed(1)});
  float card = n.x + n.y * GRID.x;
  vec3 dark, mid, high;
  vec2 glow;
  ${windows.join(" else ")}
  vec3 color = mix(dark, mid, smoothstep(-.35, .75, light));
  color = mix(color, high, smoothstep(.05, .95, light) * (1. - smoothstep(.15, 1., length(glow))));
  gl_FragColor = vec4(color, 1.);`,
  };
}

/** One cloth for the four cards, rather than one each: Safari only keeps a few
 *  WebGL contexts. Woven once the page has loaded, and again when the settings
 *  menu changes the colours, or the width the columns. Without WebGL or
 *  JavaScript, the cards keep their gradients. */
export function TileFabric() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    const widths = ["(max-width: 767px)", "(max-width: 1199px)"].map((query) => matchMedia(query));
    let stop: (() => void) | undefined;
    let woven = "";
    const update = () => {
      if (document.readyState !== "complete") return;
      const look = root.dataset.cards ?? "violet";
      const list = box.current!.nextElementSibling!;
      const { gridTemplateColumns, columnGap } = getComputedStyle(list);
      const columns = gridTemplateColumns.split(" ").length;
      if (woven === look + columns) return;
      woven = look + columns;
      stop?.();
      stop = undefined;
      if (look !== "flat" && look !== "steps") stop = weave(box.current!, dye([...list.children] as HTMLElement[], columns, parseFloat(columnGap)));
      box.current!.toggleAttribute("data-woven", Boolean(stop));
    };
    const watch = new MutationObserver(update);
    watch.observe(root, { attributes: true, attributeFilter: ["data-cards"] });
    widths.forEach((width) => width.addEventListener("change", update));
    window.addEventListener("load", update, { once: true });
    update();
    return () => {
      watch.disconnect();
      widths.forEach((width) => width.removeEventListener("change", update));
      window.removeEventListener("load", update);
      stop?.();
    };
  }, []);
  return <div className="tile-fabric" ref={box} aria-hidden="true" />;
}
