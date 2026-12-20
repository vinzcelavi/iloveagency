"use client";

import { useEffect, useRef } from "react";
import { HEART, HEART_FOLD } from "./logos";

/** `true`: the fabric only fills the diagonal band of the beam it covers, the
 *  rest is white. `false`: it fills the top of the hero, edge to edge. */
const BEAM_ONLY = false;

/** The folds: each is a wave across the cloth. `length` is the distance between
 *  two crests and `speed` how fast they come down, in px and px/s; `lean` tilts
 *  them away from one another, so that no two folds are parallel. */
const FOLDS = [
  { length: 182, speed: 16, height: 1, lean: 0.0012 },
  { length: 305, speed: 19, height: 0.8, lean: -0.0017 },
  { length: 113, speed: 13, height: 0.36, lean: 0.0034 },
  { length: 67, speed: 15, height: 0.14, lean: -0.0058 },
];

/** How fast the folds bend sideways, in radians per second. */
const BENDS = [0.13, -0.19];

const VERTEX = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0., 1.); }`;

/* Everything is in CSS pixels from the top left corner, except the ribs. */
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float density;
uniform float rib;
uniform float logo;
uniform vec3 heart;
uniform sampler2D dye;
uniform vec3 beam;
uniform float folds[${FOLDS.length}];
uniform float bends[${BENDS.length}];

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

  // Along the folds and across them: they climb to the right at 26 degrees.
  float u = dot(p, vec2(.899, -.438)), v = dot(p, vec2(.438, .899));
  v += 22. * sin(u / 330. + bends[0]) + 7. * sin(u / 131. + v / 190. + bends[1]);

  // Height of the cloth, and its slope, which is what catches the light. Each
  // wave leans over, long above and steep below, and comes and goes along u.
  float height = 0., slope = 0., a, h;
${FOLDS.map(
  ({ length, height, lean }, i) => `
  a = v * ${(6.2832 / length).toFixed(5)} + u * ${lean.toFixed(5)} - folds[${i}];
  h = ${height.toFixed(2)} * (.68 + .32 * sin(u / ${(length * 2.3).toFixed(0)}. + bends[${i % 2}] + ${i}.));
  height += h * sin(a); slope += h * cos(a + .55 * sin(a));`,
).join("")}

  // The cloth moves with its folds, and the ribs with it.
  vec2 q = p + vec2(-2.5, 5.) * height;
  float r = .5 + .5 * cos(6.2832 * (q.x + q.y) * density / rib);
  // Uneven dye, and creases along the folds.
  vec2 c = vec2(dot(q, vec2(.899, -.438)), dot(q, vec2(.438, .899)));
  float wear = noise(q / vec2(70., 52.)) + noise(c / vec2(95., 17.)) + .6 * noise(q / 5.) - 1.3;

  float light = .53 + .25 * slope + .07 * height + .1 * wear;
  // The ribs show everywhere, a little less where the light is full.
  light += (r * r - .375) * .3 * (1.2 - light);

  vec3 color = mix(DEEP, PALE, smoothstep(-.1, .5, light));
  color = mix(color, vec3(1.), .92 * smoothstep(.36, 1.12, light));

  // The heart is dyed into the cloth: it follows the folds, and the ribs
  // cross it, lighter on their crests.
  vec2 print = texture2D(dye, (q - heart.xy) / heart.z).rg;
  color *= mix(vec3(1.), vec3(.76, .68, 1.), (print.r - .45 * print.g) * (1. - .45 * r));

  // White before the list, and almost white under the logo, whose heart is violet too.
  float white = smoothstep(.66, .98, p.y / size.y);
  white = max(white, .9 - .9 * smoothstep(logo * .25, logo, length(p * vec2(1., 1.7))));
${
  BEAM_ONLY
    ? `
  // The sector of the beam: a slow rise, then its sharp edge.
  vec2 d = p - beam.xy;
  a = degrees(mod(atan(d.x, -d.y) - beam.z, 6.2832));
  white = max(white, 1. - smoothstep(14., 48., a) * (1. - smoothstep(60., 70., a)));`
    : ""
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

/** The fabric of the hero, drawn over the beam of globals.css, which shows
 *  wherever this does not run. */
function weave(box: HTMLElement) {
  const hero = box.parentElement!;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false });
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

  // One triangle, larger than the canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, drawHeart());
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const time = 0;

  function resize() {
    const { width, top: start } = hero.getBoundingClientRect();
    const height = hero.querySelector(".hero-tags")!.getBoundingClientRect().top - start;
    const density = devicePixelRatio / Math.ceil(devicePixelRatio / 2);
    canvas.width = Math.ceil(width * density);
    canvas.height = Math.floor(height * density);
    canvas.style.width = `${canvas.width / density}px`;
    canvas.style.height = `${canvas.height / density}px`;
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform2f(at("size"), canvas.width / density, canvas.height / density);
    gl!.uniform1f(at("density"), density);
    gl!.uniform1f(at("rib"), Math.round(5.7 * density));
    gl!.uniform1f(at("logo"), Math.min(460, width * 0.75));
    let edge = width;
    const side = Math.max(Math.min(height * 0.52, width * 0.4), 184);
    const top = Math.max(height * 0.14, 60);
    if (BEAM_ONLY) {
      // Where globals.css draws the beam: a cone in a box 1.6 times the hero, turned about its centre.
      const style = getComputedStyle(hero);
      const [from, x, y] = style.getPropertyValue("--fold").match(/[\d.]+/g)!.map(Number);
      const turn = (parseFloat(style.getPropertyValue("--turn")) * Math.PI) / 180;
      const dx = (x / 100 - 0.5) * 1.6 * width;
      const dy = (y / 100 - 0.5) * 1.6 * hero.offsetHeight;
      const beamX = width / 2 + dx * Math.cos(turn) - dy * Math.sin(turn);
      const beamY = hero.offsetHeight / 2 + dx * Math.sin(turn) + dy * Math.cos(turn);
      const angle = (from * Math.PI) / 180 + turn;
      gl!.uniform3f(at("beam"), beamX, beamY, angle);
      edge = beamX + (beamY - top - side / 2) * Math.tan(angle + (65 * Math.PI) / 180);
    }
    // The heart hangs on the right, under the menu's button, a little cut by the
    // fabric's edge. A mere band behind the header has no room for it.
    const margin = (side * 28) / 200;
    const left = height < 200 ? 2 * width : edge - side * 0.92;
    gl!.uniform3f(at("heart"), left - margin, top - margin, side + 2 * margin);
    draw();
  }

  function draw() {
    const turn = 2 * Math.PI;
    gl!.uniform1fv(at("folds"), FOLDS.map(({ length, speed }) => ((time * speed) / length % 1) * turn));
    gl!.uniform1fv(at("bends"), BENDS.map((speed) => (time * speed) % turn));
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }

  box.append(canvas);
  const sizes = new ResizeObserver(resize);
  for (const element of [hero, ...hero.children]) if (element !== box) sizes.observe(element);
  return () => {
    sizes.disconnect();
    canvas.remove();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}

export function HeroFabric() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => weave(box.current!), []);
  return <div className="hero-fabric" ref={box} aria-hidden="true" />;
}
