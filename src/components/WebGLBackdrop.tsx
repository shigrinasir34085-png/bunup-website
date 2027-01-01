"use client";

import { useEffect, useRef } from "react";
import type { HeroItem } from "@/data/bunupData";

interface WebGLBackdropProps {
  item: HeroItem;
}

const VERT_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAG_SHADER = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  uniform vec3 u_base;
  uniform vec3 u_mid;
  uniform vec3 u_highlight;
  uniform vec3 u_accent;
  uniform float u_isDark;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Subtle mouse lean
    vec2 mouseOffset = (u_mouse - 0.5) * 0.16;
    p += mouseOffset;

    float t = u_time * 0.16;

    // Domain-warped liquid-satin silk waves
    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t * 0.7, t * 0.3)),
      fbm(p * 1.45 + vec2(-t * 0.4, t * 0.6) + vec2(5.2, 1.3))
    );
    float f = fbm(p * 1.85 + 1.35 * q + vec2(t * 0.25, -t * 0.2));

    // Glossy satin sheen ridge
    float satin = smoothstep(0.28, 0.78, f);
    float sheen = pow(smoothstep(0.45, 0.92, f), 2.4);

    vec3 col = mix(u_base, u_mid, satin);
    col = mix(col, u_highlight, sheen * 0.58);

    // Overhead swaying light beam
    float beamCenter = 0.5 + sin(u_time * 0.45) * 0.08 + mouseOffset.x * 0.35;
    float beamDist = abs(uv.x - beamCenter - (1.0 - uv.y) * 0.12);
    float beam = exp(-beamDist * beamDist * 14.0) * smoothstep(0.0, 0.95, uv.y);
    col += u_highlight * beam * (u_isDark > 0.5 ? 0.16 : 0.24);

    // Centerpiece radial glow behind the product
    float centerDist = length((uv - vec2(0.5, 0.48)) * vec2(aspect * 0.78, 1.0));
    float centerGlow = exp(-centerDist * centerDist * 4.2);
    col = mix(col, u_highlight, centerGlow * (u_isDark > 0.5 ? 0.20 : 0.32));

    // Subtle concentric liquid ripples near the base
    vec2 rippleCenter = vec2(0.5, 0.16);
    vec2 rp = (uv - rippleCenter) * vec2(aspect * 0.85, 2.6);
    float rDist = length(rp);
    float ripple = sin(rDist * 26.0 - u_time * 2.2) * exp(-rDist * 3.8);
    float rippleMask = smoothstep(0.36, 0.08, uv.y) * smoothstep(0.0, 0.08, uv.y);
    col += u_accent * ripple * rippleMask * (u_isDark > 0.5 ? 0.12 : 0.08);

    // Soft editorial vignette
    float vig = smoothstep(1.32, 0.32, length((uv - 0.5) * vec2(aspect * 0.82, 1.08)));
    col *= mix(u_isDark > 0.5 ? 0.58 : 0.86, 1.0, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function WebGLBackdrop({ item }: WebGLBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetRef = useRef({
    base: [...item.shaderColors.base],
    mid: [...item.shaderColors.mid],
    highlight: [...item.shaderColors.highlight],
    accent: [...item.shaderColors.accent],
    isDark: item.isDark ? 1 : 0,
  });

  useEffect(() => {
    targetRef.current = {
      base: [...item.shaderColors.base],
      mid: [...item.shaderColors.mid],
      highlight: [...item.shaderColors.highlight],
      accent: [...item.shaderColors.accent],
      isDark: item.isDark ? 1 : 0,
    };
  }, [item]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, "u_time");
    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uBase = gl.getUniformLocation(program, "u_base");
    const uMid = gl.getUniformLocation(program, "u_mid");
    const uHighlight = gl.getUniformLocation(program, "u_highlight");
    const uAccent = gl.getUniformLocation(program, "u_accent");
    const uIsDark = gl.getUniformLocation(program, "u_isDark");

    const current = {
      base: [...targetRef.current.base],
      mid: [...targetRef.current.mid],
      highlight: [...targetRef.current.highlight],
      accent: [...targetRef.current.accent],
      isDark: targetRef.current.isDark,
    };

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const handleMove = (e: MouseEvent) => {
      mouse.tx = e.clientX / Math.max(window.innerWidth, 1);
      mouse.ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const resize = () => {
      // Reduced resolution scale (0.55x) for silky-smooth 30fps performance
      const scale = 0.55;
      const w = Math.max(320, Math.floor(window.innerWidth * scale));
      const h = Math.max(240, Math.floor(window.innerHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMove, { passive: true });

    let rafId = 0;
    let lastFrame = 0;
    const startTime = performance.now();

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      // Cap at ~30fps to keep GPU load minimal
      if (now - lastFrame < 32) return;
      lastFrame = now;

      const t = (now - startTime) * 0.001;
      const tgt = targetRef.current;
      const smooth = 0.11;

      for (let i = 0; i < 3; i++) {
        current.base[i] = lerp(current.base[i], tgt.base[i], smooth);
        current.mid[i] = lerp(current.mid[i], tgt.mid[i], smooth);
        current.highlight[i] = lerp(current.highlight[i], tgt.highlight[i], smooth);
        current.accent[i] = lerp(current.accent[i], tgt.accent[i], smooth);
      }
      current.isDark = lerp(current.isDark, tgt.isDark, smooth);

      mouse.x = lerp(mouse.x, mouse.tx, 0.08);
      mouse.y = lerp(mouse.y, mouse.ty, 0.08);

      gl.uniform1f(uTime, t);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform3fv(uBase, current.base);
      gl.uniform3fv(uMid, current.mid);
      gl.uniform3fv(uHighlight, current.highlight);
      gl.uniform3fv(uAccent, current.accent);
      gl.uniform1f(uIsDark, current.isDark);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  const fallbackBg = `radial-gradient(circle at 50% 45%, rgb(${Math.round(
    item.shaderColors.highlight[0] * 255
  )}, ${Math.round(item.shaderColors.highlight[1] * 255)}, ${Math.round(
    item.shaderColors.highlight[2] * 255
  )}), rgb(${Math.round(item.shaderColors.base[0] * 255)}, ${Math.round(
    item.shaderColors.base[1] * 255
  )}, ${Math.round(item.shaderColors.base[2] * 255)}))`;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ background: fallbackBg }}
    />
  );
}
