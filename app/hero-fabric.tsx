"use client";

import { useEffect, useRef } from "react";
import { HEART, HEART_FOLD } from "./logos";

/** `true`: the fabric only fills the top right corner, the rest is white.
 *  `false`: it fills the top of the hero, edge to edge. */
const CORNER_ONLY = true;

/** Whether the logo's heart is printed in the fabric. */
const SHOW_HEART = false;

/** The folds: each is a wave across the cloth. `length` is the distance between
 *  two crests and `speed` how fast they come down, in px and px/s; `lean` tilts
 *  them away from one another, so that no two folds are parallel. */
export const FOLDS = [
  { length: 156, speed: 16.5, height: 1, lean: 0.0014 },
  { length: 262, speed: 18, height: 0.8, lean: -0.002 },
  { length: 99, speed: 14, height: 0.36, lean: 0.0038 },
  { length: 61, speed: 15, height: 0.14, lean: -0.0062 },
];

/** How fast the folds bend sideways, in radians per second. */
export const BENDS = [0.13, -0.19];

const VERTEX = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0., 1.); }`;

/* Everything is in CSS pixels from the top left corner, except the ribs. */
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float density;
uniform float rib;
uniform vec2 logo;
uniform vec3 heart;
uniform sampler2D dye;
uniform float folds[${FOLDS.length}];
uniform float bends[${BENDS.length}];
uniform vec3 cursor;
uniform vec4 tip;

const vec3 DEEP = vec3(.608, .525, 1.);   // #9b86ff
const vec3 PALE = vec3(.804, .765, 1.);   // #cdc3ff

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.55); }

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f *= f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y * density - gl_FragCoord.y) / density;

  // How much of the cursor's dent there is here.
  vec2 away = (p - cursor.xy) / 130.;
  float dent = cursor.z * exp(-dot(away, away));

  // Along the folds and across them: they climb to the right at 26 degrees.
  float u = dot(p, vec2(.899, -.438)), v = dot(p, vec2(.438, .899));
  v += 22. * sin(u / 330. + bends[0]) + 7. * sin(u / 131. + v / 190. + bends[1]) + 30. * dent;

  // Height of the cloth, and its slope, which is what catches the light. Each
  // wave leans over, long above and steep below, and comes and goes along u.
  float height = 0., slope = 0., a, h;
${FOLDS.map(
  ({ length, height, lean }, i) => `
  a = v * ${(6.2832 / length).toFixed(5)} + u * ${lean.toFixed(5)} - folds[${i}];
  h = ${height.toFixed(2)} * (.68 + .32 * sin(u / ${(length * 2.3).toFixed(0)}. + bends[${i % 2}] + ${i}.));
  height += h * sin(a); slope += h * cos(a + .55 * sin(a));`,
).join("")}

  // Pressed cloth: deeper folds, around a hollow that has its own light.
  height = height * (1. + .4 * dent) - .9 * dent;
  slope = slope * (1. + .35 * dent) + 1.3 * dent * dot(away, vec2(.438, .899));

  // The cloth moves with its folds, and the ribs with it.
  vec2 q = p + vec2(-2.5, 5.) * height;
  float r = .5 + .5 * cos(6.2832 * (q.x + q.y) * density / rib);
  // Uneven dye, and creases along the folds.
  vec2 c = vec2(dot(q, vec2(.899, -.438)), dot(q, vec2(.438, .899)));
  float wear = noise(q / vec2(70., 52.)) + noise(c / vec2(95., 17.)) + .6 * noise(q / 5.) - 1.3;

  float light = .57 + .25 * slope + .07 * height + .1 * wear;
  // The ribs show everywhere, a little less where the light is full.
  light += (r * r - .375) * .3 * (1.2 - light);

  vec3 color = mix(DEEP, PALE, smoothstep(-.1, .5, light));
  color = mix(color, vec3(1.), .92 * smoothstep(.36, 1.12, light));

  // The heart is dyed into the cloth: it follows the folds, and the ribs
  // cross it, lighter on their crests.
  vec2 print = texture2D(dye, (q - heart.xy) / heart.z).rg;
  color *= mix(vec3(1.), vec3(.76, .68, 1.), (print.r - .45 * print.g) * (1. - .45 * r));

  // White before the list, and almost white under the logo, whose heart is violet too.
  float clear = .95 - .95 * smoothstep(logo.y * .25, logo.y, length(vec2(max(p.x - logo.x, 0.), p.y * 1.7)));
  float white = max(smoothstep(${CORNER_ONLY ? ".4" : ".15"}, .98, p.y / size.y), clear);
${
  CORNER_ONLY
    ? `
  // The corner: almost half of the screen, a little less on a very wide one, on
  // the right of a line that leans outwards.
  float start = mix(.34, .48, smoothstep(1440., 2560., size.x));
  white = mix(1., white, smoothstep(0., .24, p.x / size.x - start - .22 * p.y / size.y));`
    : ""
}
  // Hero 04: the cloth hangs from the top instead, in a V whose tip, rounded,
  // is behind the title, and fades fast under it. Each side wavers on its own,
  // and frays with the wear, less on a narrow screen.
  if (tip.z > 0.) {
    vec2 d = p - tip.xy;
    float scale = min(1., size.x / 1440.);
    float waver = 160. * (mix(noise(vec2(p.y / 190., 2.)), noise(vec2(p.y / 190., 7.)), smoothstep(-80., 80., d.x)) - .5);
    float beyond = sqrt(d.x * d.x + 3600.) + d.y * tip.z + max(d.y, 0.) + scale * (waver + 50. * wear);
    white = max(smoothstep(-tip.w, tip.w, beyond), clear);
  }
  color = mix(color, vec3(1.), white);
  gl_FragColor = vec4(color, 1.);
}`;

/** The logo's heart on a square of 256 units, 28 of them empty all around: its
 *  shape in red, its fold in green. */
function drawHeart() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const context = canvas.getContext("2d")!;
  context.setTransform(4, 0, 0, 4, 112, 112);
  context.fillStyle = "#f00";
  context.fill(new Path2D(HEART));
  context.fillStyle = "#ff0";
  context.fill(new Path2D(HEART_FOLD));
  return canvas;
}

/** Moves `value` to `target` without ever jumping, nor passing it: a critically
 *  damped spring, exact whatever the step. */
export function spring(value: { at: number; speed: number }, target: number, stiffness: number, step: number) {
  const gap = value.at - target;
  const push = (value.speed + stiffness * gap) * step;
  const left = Math.exp(-stiffness * step);
  value.at = target + (gap + push) * left;
  value.speed = (value.speed - stiffness * push) * left;
}

/** The fabric of the hero. Wherever this does not run, the hero is white. */
function weave(box: HTMLElement) {
  const hero = box.parentElement!;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    powerPreference: "low-power",
    // No graphics card: plain white, rather than a processor drawing cloth.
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

  // One triangle, larger than the canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, drawHeart());
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  let time = 0;
  let last = 0;
  let frame = 0;
  let ratio = 0;
  let visible = false;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(pointer: fine)");
  /** The pointer, in the window, and the dent that follows it, in the fabric. */
  let pointer: PointerEvent | null = null;
  const dent = { x: { at: 0, speed: 0 }, y: { at: 0, speed: 0 }, depth: { at: 0, speed: 0 } };

  function resize() {
    const { width, top: start } = hero.getBoundingClientRect();
    // Heroes 02 and 03 (settings menu) move the list: measured where hero 01
    // has it, the fabric keeps its height. Hero 04 has it all over the hero,
    // its V down to the title.
    const root = document.documentElement;
    const layout = root.dataset.hero;
    const centred = layout === "04";
    if (layout && !centred) root.dataset.hero = "01";
    // On a phone the title is high up, over the cloth, which goes on down to the text.
    const end = hero.querySelector(matchMedia("(max-width: 767px)").matches ? ".hero-side > p" : ".h1")!.getBoundingClientRect();
    // The V's tip, and its blur, past which the cloth is white: drawn no further,
    // where the horizon comes up.
    const tip = end.bottom - start;
    const blur = Math.max(36, width * 0.06);
    const height = centred ? Math.min(hero.offsetHeight, tip + 1.5 * blur) : hero.querySelector(".hero-tags")!.getBoundingClientRect().top - start;
    if (layout && !centred) root.dataset.hero = layout;
    ratio = devicePixelRatio;
    const density = devicePixelRatio / Math.ceil(devicePixelRatio / 2);
    canvas.width = Math.ceil(width * density);
    canvas.height = Math.floor(height * density);
    canvas.style.width = `${canvas.width / density}px`;
    canvas.style.height = `${canvas.height / density}px`;
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform2f(at("size"), canvas.width / density, canvas.height / density);
    gl!.uniform1f(at("density"), density);
    gl!.uniform1f(at("rib"), Math.round(5.7 * density));
    // The logo stands on the page's margin, far from the edge on a wide screen.
    gl!.uniform2f(at("logo"), parseFloat(getComputedStyle(hero).paddingLeft), Math.min(430, width * 0.7));
    const side = Math.max(Math.min(height * 0.52, width * 0.4), 184);
    const top = Math.max(height * 0.14, 60);
    // The heart hangs on the right, under the menu's button, a little cut by the
    // screen's edge. A mere band behind the header has no room for it.
    const margin = (side * 28) / 200;
    const left = SHOW_HEART && height >= 200 ? width - side * 0.92 : 2 * width;
    gl!.uniform3f(at("heart"), left - margin, top - margin, side + 2 * margin);
    // The V: its tip, then how fast its sides part going up, at most 40% of the
    // screen on each side at the top, and their blur.
    gl!.uniform4f(at("tip"), width / 2, tip, centred ? Math.min(0.85, (width * 0.4) / tip) : 0, blur);
    draw();
  }

  function draw() {
    const turn = 2 * Math.PI;
    // Turns are counted here, in double precision: the shader only gets what is
    // left of them, and the folds do not shake after an hour.
    gl!.uniform1fv(folds, FOLDS.map(({ length, speed }) => (((time * speed) / length) % 1) * turn));
    gl!.uniform1fv(bends, BENDS.map((speed) => (time * speed) % turn));
    gl!.uniform3f(cursor, dent.x.at, dent.y.at, dent.depth.at);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }

  function follow(step: number) {
    let depth = 0;
    if (pointer) {
      const corner = canvas.getBoundingClientRect();
      const x = pointer.clientX - corner.left;
      const y = pointer.clientY - corner.top;
      // A new dent forms where the pointer is. One that is still there goes to
      // it, never in a rush: too far behind, it fades and forms again.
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
    // After a pause the cloth picks up where it was.
    const step = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += step;
    follow(step);
    if (devicePixelRatio !== ratio) resize();
    else draw();
  }

  /** Runs while the fabric is on screen (a hidden tab has no frames). With
   *  reduced motion, one still image. */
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
    window.removeEventListener("pointermove", move);
    window.removeEventListener("resize", resize);
    document.documentElement.removeEventListener("pointerleave", leave);
    canvas.removeEventListener("webglcontextlost", stop);
    canvas.remove();
    delete box.dataset.ready;
    if (!gl!.isContextLost()) gl!.getExtension("WEBGL_lose_context")?.loseContext();
  }

  box.append(canvas);
  resize();
  box.dataset.ready = "";
  for (const element of [hero, ...hero.children]) if (element !== box) sizes.observe(element);
  screen.observe(canvas);
  reduced.addEventListener("change", play);
  window.addEventListener("pointermove", move, { passive: true });
  // The texts can move without changing size (another layout of the hero).
  window.addEventListener("resize", resize);
  document.documentElement.addEventListener("pointerleave", leave);
  // The browser took the context back: plain white again.
  canvas.addEventListener("webglcontextlost", stop);
  return stop;
}

export function HeroFabric() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let stop: (() => void) | undefined;
    const start = () => {
      stop = weave(box.current!);
    };
    // Never before the page itself.
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      stop?.();
    };
  }, []);
  return <div className="hero-fabric" ref={box} aria-hidden="true" />;
}
