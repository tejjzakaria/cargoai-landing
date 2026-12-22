"use client";

import { useEffect, useRef } from "react";

/**
 * The light behind the page, drawn by one small shader. Purely decorative.
 * - curtain: tall strips of light behind ribbed glass, dark in the middle where the headline sits
 * - horizon: a beam that lands on a lit horizon
 * Without WebGL the CSS gradient on .light-* stays visible. With reduced motion it draws one still frame.
 */

const modes = { curtain: 0, horizon: 1 } as const;

const vertex = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const fragment = `
precision highp float;
uniform vec2 r; uniform float t; uniform float mode; uniform float bar; uniform float line; uniform float light;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

const vec3 page = vec3(.012, .047, .071);
const vec3 sea = vec3(.016, .235, .365);
const vec3 deep = vec3(.055, .486, .439);
const vec3 bright = vec3(.204, .871, .769);
const vec3 pale = vec3(.62, 1., .95);

vec3 curtain(vec2 uv){
  float n = max(7., floor(r.x / bar));
  n += 1. - mod(n, 2.);
  float c = floor(uv.x * n), f = fract(uv.x * n);
  float bx = (c + .5) / n * 2. - 1.;
  float x = bx + (f - .5) * 2.4 / n;
  float a = abs(x);

  float w1 = noise(vec2(bx * 2.6 + 3., t * .16));
  float w2 = noise(vec2(bx * 5.2 - 7., t * .23 + 9.));
  float small = step(r.x, 900.);
  float h = mix(mix(.20, .12, small), mix(.50, .27, small), smoothstep(.05, .78, a)) + (w1 - .5) * mix(.20, .10, small);
  float d = uv.y - h;
  float band = exp(-pow(d / (d > 0. ? mix(.12 + .20 * a, .10, small) : .26), 2.));
  float side = smoothstep(.04, .50, a) * (1. - smoothstep(.60, 1.08, a));
  float i = band * (.20 + .80 * side) * (.70 + .55 * w2);

  i = 1. - exp(-i * 1.25);
  vec3 col = page;
  col += sea * exp(-uv.y * 2.4) * (1.05 + .4 * w1) * (1. - .5 * smoothstep(.5, 1., a));
  col += deep * i * .80;
  col += bright * pow(i, 2.0) * .84;
  col += pale * pow(i, 5.) * .22;
  col *= .74 + .34 * f;
  col += bright * smoothstep(.965, 1., f) * i * .12;

  float qx = uv.x * 2. - 1.;
  float quiet = mix(exp(-qx * qx / .42 - (uv.y - .72) * (uv.y - .72) / .050), smoothstep(.26, .46, uv.y), small);
  col = mix(col, page, quiet * .86);
  return mix(page, col, smoothstep(0., .16, uv.y) * smoothstep(1.02, .80, uv.y));
}

vec3 horizon(vec2 uv){
  float x = (uv.x * 2. - 1.) * min(r.x / r.y, 1.9) / 1.6;
  float y = uv.y - line;
  float breathe = .92 + .10 * noise(vec2(t * .35, 2.));
  float s = x * x;
  vec3 col = page;
  if (y > 0.) {
    float dome = exp(-y * (6.5 + 26. * s)) * exp(-s * 2.2) * breathe;
    float far = exp(-y * 2.6) * exp(-s * 3.5);
    float beam = exp(-s / (.0022 + .010 * exp(-y * 5.))) * exp(-y * 1.25) * smoothstep(1. - line, .25, y);
    col += sea * far * .55 + deep * dome * 1.05 + bright * pow(dome, 1.9) * .85 + pale * pow(dome, 6.) * .55;
    col += (deep * .75 + bright * .42) * beam * breathe;
    vec2 g = vec2(uv.x * r.x, uv.y * r.y - t * 7.) / 46.;
    float k = hash(floor(g));
    vec2 o = fract(g) - .5 - (vec2(k, fract(k * 17.)) - .5) * .7;
    col += pale * step(.86, k) * smoothstep(.034, .0, length(o)) * (dome * .9 + far * .5);
  } else {
    col += deep * exp(y * 7.) * exp(-s * 2.8) * .42 + sea * exp(y * 3.) * exp(-s * 2.) * .30;
  }
  col += pale * exp(-abs(y) * r.y / 1.6) * exp(-s * 2.6) * .9;
  return mix(page, col, smoothstep(0., .12, uv.y) * smoothstep(1., .86, uv.y));
}

void main(){
  vec2 uv = gl_FragCoord.xy / r;
  vec3 col = mode < .5 ? curtain(uv) : horizon(uv);
  if (light > .5) {
    // Light theme: the same light, as teal on a pale page instead of light on a dark one.
    vec3 add = max(col - page, vec3(0.));
    float k = 1. - exp(-dot(add, vec3(.12, .62, .18)) * 2.);
    col = mix(vec3(.953, .973, .973), vec3(.20, .76, .69), k * .85);
  }
  col += (hash(gl_FragCoord.xy + fract(t) * 61.) - .5) * (light > .5 ? .018 : .032);
  gl_FragColor = vec4(col, 1.);
}`;

export function Light({ mode, line = 0.4, className = "" }: { mode: keyof typeof modes; line?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const [size, time] = [uniform("r"), uniform("t")];
    gl.uniform1f(uniform("mode"), modes[mode]);
    gl.uniform1f(uniform("line"), line);
    const bar = uniform("bar");
    const light = uniform("light");
    const setTheme = () => gl.uniform1f(light, document.documentElement.dataset.theme === "light" ? 1 : 0);
    setTheme();

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let visible = false;

    const draw = (now: number) => {
      gl.uniform1f(time, still.matches ? 12 : 12 + now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    // 30 frames a second is enough for slow light, and only while it is on screen.
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 32) return;
      last = now;
      draw(now);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (visible && !still.matches && !document.hidden) frame = requestAnimationFrame(loop);
      else if (visible) draw(0);
    };

    const resize = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(size, w, h);
      gl.uniform1f(bar, w < 700 ? 34 : 62);
      draw(performance.now());
      canvas.style.opacity = "1";
    });
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    // Redraw at once when the visitor switches the theme.
    const themeChange = new MutationObserver(() => {
      setTheme();
      draw(performance.now());
    });
    themeChange.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    resize.observe(canvas);
    inView.observe(canvas);
    document.addEventListener("visibilitychange", update);
    still.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      themeChange.disconnect();
      inView.disconnect();
      document.removeEventListener("visibilitychange", update);
      still.removeEventListener("change", update);
    };
  }, [mode, line]);

  return (
    <div aria-hidden="true" className={`light-${mode} pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <canvas ref={ref} className="size-full opacity-0 transition-opacity duration-500" />
    </div>
  );
}
