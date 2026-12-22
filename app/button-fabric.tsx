"use client";

import { useEffect, useRef } from "react";
import { BENDS, FOLDS, spring } from "./hero-fabric";

/** How big the hero's folds are here: half their size, at their pace. */
const SCALE = 0.5;

const VERTEX = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0., 1.); }`;

/* The hero's cloth (hero-fabric.tsx), without its heart nor its white, in
   graphite. Its folds and dye are worked out in cloth units, CSS pixels over
   SCALE; its ribs keep their size in pixels. */
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float density;
uniform float rib;
uniform float folds[${FOLDS.length}];
uniform float bends[${BENDS.length}];
uniform vec3 cursor;

const vec3 DEEP = vec3(.114, .133, .188);  // #1d2230
const vec3 PALE = vec3(.216, .267, .361);  // #37445c
// The lightest the cloth gets: white text on it stays above 4.5:1.
const vec3 HIGH = vec3(.271, .337, .467);  // #455677

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.55); }

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f *= f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y * density - gl_FragCoord.y) / density / ${SCALE.toFixed(2)};

  vec2 away = (p - cursor.xy) / 130.;
  float dent = cursor.z * exp(-dot(away, away));

  float u = dot(p, vec2(.899, -.438)), v = dot(p, vec2(.438, .899));
  v += 22. * sin(u / 330. + bends[0]) + 7. * sin(u / 131. + v / 190. + bends[1]) + 30. * dent;

  float height = 0., slope = 0., a, h;
${FOLDS.map(
  ({ length, height, lean }, i) => `
  a = v * ${(6.2832 / length).toFixed(5)} + u * ${lean.toFixed(5)} - folds[${i}];
  h = ${height.toFixed(2)} * (.68 + .32 * sin(u / ${(length * 2.3).toFixed(0)}. + bends[${i % 2}] + ${i}.));
  height += h * sin(a); slope += h * cos(a + .55 * sin(a));`,
).join("")}

  height = height * (1. + .4 * dent) - .9 * dent;
  slope = slope * (1. + .35 * dent) + 1.3 * dent * dot(away, vec2(.438, .899));

  vec2 q = p + vec2(-2.5, 5.) * height;
  float r = .5 + .5 * cos(6.2832 * (q.x + q.y) * ${SCALE.toFixed(2)} * density / rib);
  vec2 c = vec2(dot(q, vec2(.899, -.438)), dot(q, vec2(.438, .899)));
  float wear = noise(q / vec2(70., 52.)) + noise(c / vec2(95., 17.)) + .6 * noise(q / 5.) - 1.3;

  // Deeper folds than the hero's, on a darker ground: the waves show more.
  float light = .45 + .38 * slope + .12 * height + .1 * wear;
  // Unlike the hero's, the ribs grow on the crests: the light shows the weave.
  light += (r * r - .375) * (.16 + .16 * smoothstep(.35, .9, light));

  vec3 color = mix(DEEP, PALE, smoothstep(-.1, .5, light));
  color = mix(color, HIGH, smoothstep(.5, 1.1, light));
  gl_FragColor = vec4(color, 1.);
}`;

/** The cloth of the hero's button, in `box`. Wherever this does not run, the
 *  button is plain graphite (globals.css). */
function weave(box: HTMLElement) {
  const button = box.parentElement!;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const [folds, bends, cursor] = ["folds", "bends", "cursor"].map(at);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  let time = 0;
  let last = 0;
  let frame = 0;
  let visible = false;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(pointer: fine)");
  /** The pointer, over the button, and the dent that follows it, in cloth units. */
  let pointer: PointerEvent | null = null;
  const dent = { x: { at: 0, speed: 0 }, y: { at: 0, speed: 0 }, depth: { at: 0, speed: 0 } };

  function resize() {
    // Small enough to be drawn at the screen's full density, ribs included.
    const density = devicePixelRatio;
    canvas.width = Math.ceil(button.offsetWidth * density);
    canvas.height = Math.ceil(button.offsetHeight * density);
    canvas.style.width = `${canvas.width / density}px`;
    canvas.style.height = `${canvas.height / density}px`;
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform2f(at("size"), canvas.width / density, canvas.height / density);
    gl!.uniform1f(at("density"), density);
    gl!.uniform1f(at("rib"), Math.round(5.7 * density));
    draw();
  }

  function draw() {
    const turn = 2 * Math.PI;
    gl!.uniform1fv(folds, FOLDS.map(({ length, speed }) => (((time * speed) / length) % 1) * turn));
    gl!.uniform1fv(bends, BENDS.map((speed) => (time * speed) % turn));
    gl!.uniform3f(cursor, dent.x.at, dent.y.at, dent.depth.at);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }

  /** As in the hero, at this scale: a dent forms under the pointer and goes
   *  after it, then fills back once it has left. */
  function follow(step: number) {
    let depth = 0;
    if (pointer) {
      const corner = canvas.getBoundingClientRect();
      const x = (pointer.clientX - corner.left) / SCALE;
      const y = (pointer.clientY - corner.top) / SCALE;
      if (dent.depth.at < 0.01) Object.assign(dent, { x: { at: x, speed: 0 }, y: { at: y, speed: 0 } });
      const right = x - dent.x.at;
      const down = y - dent.y.at;
      const reach = Math.min(1, 160 / Math.hypot(right, down));
      depth = reach ** 2;
      spring(dent.x, dent.x.at + right * reach, 6, step);
      spring(dent.y, dent.y.at + down * reach, 6, step);
    }
    spring(dent.depth, depth, 4, step);
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    const step = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += step;
    follow(step);
    draw();
  }

  /** Runs while the button is on screen. With reduced motion, one still image. */
  function play() {
    cancelAnimationFrame(frame);
    if (reduced.matches) {
      dent.depth = { at: 0, speed: 0 };
      draw();
    } else if (visible) frame = requestAnimationFrame(tick);
  }

  const move = (event: PointerEvent) => {
    pointer = fine.matches && event.pointerType !== "touch" ? event : null;
  };
  const leave = () => {
    pointer = null;
  };

  const sizes = new ResizeObserver(resize);
  const screen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  });

  function stop() {
    cancelAnimationFrame(frame);
    sizes.disconnect();
    screen.disconnect();
    reduced.removeEventListener("change", play);
    button.removeEventListener("pointermove", move);
    button.removeEventListener("pointerleave", leave);
    window.removeEventListener("resize", resize);
    canvas.removeEventListener("webglcontextlost", stop);
    canvas.remove();
    if (!gl!.isContextLost()) gl!.getExtension("WEBGL_lose_context")?.loseContext();
  }

  box.append(canvas);
  resize();
  sizes.observe(button);
  screen.observe(canvas);
  reduced.addEventListener("change", play);
  button.addEventListener("pointermove", move, { passive: true });
  button.addEventListener("pointerleave", leave);
  // A new screen density changes no size.
  window.addEventListener("resize", resize);
  canvas.addEventListener("webglcontextlost", stop);
  return stop;
}

/** The hero button's cloth: woven while <html data-cta="fabric">, after the page
 *  has loaded, and taken down when the settings menu picks another button. */
export function ButtonFabric() {
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    let stop: (() => void) | undefined;
    const update = () => {
      const on = root.dataset.cta === "fabric";
      if (on && !stop && document.readyState === "complete") stop = weave(box.current!);
      else if (!on && stop) {
        stop();
        stop = undefined;
      }
    };
    const watch = new MutationObserver(update);
    watch.observe(root, { attributes: true, attributeFilter: ["data-cta"] });
    window.addEventListener("load", update, { once: true });
    update();
    return () => {
      watch.disconnect();
      window.removeEventListener("load", update);
      stop?.();
    };
  }, []);
  return <span className="button-fabric" ref={box} aria-hidden="true" />;
}
