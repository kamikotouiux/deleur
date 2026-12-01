"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { useMediaParallax } from "./motion";

/* Lens-defocus scroll effect for a full-bleed video, after the free Framer component
   "Unfocused" (framer.com/marketplace/components/unfocused), with the settings of its Scroll demo:
   blur 200, falloff 1 (smoothstep) at 45° from the left edge, chromatic dispersion 0.4,
   grain 1 (darker blend), scale 0.3. The amount follows the section on its way up:
   fully unfocused when its top enters at the bottom of the screen, sharp when its top reaches
   the top of the screen (spring-smoothed). Raw WebGL, the playing video is the texture.
   Falls back to the plain video (or poster) when WebGL is not available. */

const SETTINGS = {
  blur: 200,
  falloff: 1,
  falloffType: 0, // smoothstep
  angle: (45 * Math.PI) / 180,
  dispersion: 0.4,
  noise: 1,
  noiseBlend: 2, // darker
  scale: 0.3,
  origin: [0, 0.5] as [number, number],
};

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

// Fragment shader from the Unfocused component (cover-fit moved here from its vertex shader).
const FRAG = `
precision mediump float;
uniform sampler2D uTexture;
uniform vec2 uMediaSize;
uniform vec2 uPanelSize;
uniform float uBlur;
uniform float uFalloff;
uniform float uFalloffType;
uniform float uAngle;
uniform float uDispersion;
uniform float uNoise;
uniform float uNoiseBlend;
uniform float uScale;
uniform vec2 uOrigin;
uniform float uBrightness;
varying vec2 vUv;

const float PI2 = 6.28318530718;
const int SAMPLES = 24;
const float INV_SAMPLES = 1.0 / float(SAMPLES);
const vec3 LUMA_WEIGHTS = vec3(0.299, 0.587, 0.114);
const float MAX_DIST = 0.70710678118;

float rand(vec2 co) { return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 uv) { return rand(uv) * 2.0 - 1.0; }

vec2 applyRadialScale(vec2 uv, float scale) {
  vec2 fromCenter = uv - 0.5;
  float distance = length(fromCenter);
  if (distance < 0.001) return uv;
  float normalizedDistance = distance * 1.41421356237;
  float transformedDistance = pow(normalizedDistance, scale) * MAX_DIST;
  return 0.5 + normalize(fromCenter) * transformedDistance;
}

float calculateNoiseLuminanceFactor(float luminance, int blendMode) {
  if (blendMode == 0) return 1.0;
  float smoothLum = smoothstep(0.2, 0.8, luminance);
  if (blendMode == 1) return 1.0 - smoothLum * smoothLum;
  if (blendMode == 2) return smoothLum * smoothLum;
  if (blendMode == 3) {
    float centerBias = 1.0 - abs(luminance - 0.5) * 2.0;
    return max(pow(centerBias, 1.5), 0.1);
  }
  return 1.0;
}

float applyFalloff(float t, int falloffType) {
  if (falloffType == 1) return t * t;
  if (falloffType == 2) return t * t * t;
  if (falloffType == 3) return sqrt(t);
  return smoothstep(0.0, 1.0, t);
}

void main() {
  // cover fit (texture is flipped on upload, so v grows upwards like vUv)
  vec2 ratio = vec2(
    min((uPanelSize.x / uPanelSize.y) / (uMediaSize.x / uMediaSize.y), 1.0),
    min((uPanelSize.y / uPanelSize.x) / (uMediaSize.y / uMediaSize.x), 1.0)
  );
  vec2 tc = (vUv - 0.5) * ratio + 0.5;

  if (uBlur <= 0.0) {
    gl_FragColor = vec4(texture2D(uTexture, tc).rgb * uBrightness, 1.0);
    return;
  }

  vec2 scaledTextureCoord = applyRadialScale(tc, 1.0 + uScale * 0.2);
  vec2 gradientDirection = vec2(cos(uAngle), sin(uAngle));
  vec2 fromOrigin = vUv - uOrigin;
  float projectionOnGradient = dot(fromOrigin, gradientDirection);
  float falloffDistance = clamp(max(projectionOnGradient, 0.0) / 0.7, 0.0, 1.0);
  int falloffType = int(uFalloffType + 0.5);
  float falloffCurve = applyFalloff(falloffDistance, falloffType);
  float reversedFalloff = 1.0 - falloffCurve;
  float blurStrength = mix(uBlur, reversedFalloff * uBlur, clamp(uFalloff, 0.0, 1.0));

  float dispersionFalloffStrength = mix(uDispersion, reversedFalloff * uDispersion, clamp(uFalloff, 0.0, 1.0));
  float dispersionStrength = dispersionFalloffStrength * blurStrength * 0.5;
  vec2 texelSize = 1.0 / uMediaSize;
  vec2 panelTexelRatio = uPanelSize / uMediaSize;
  float baseRadius = blurStrength * max(texelSize.x, texelSize.y) * max(panelTexelRatio.x, panelTexelRatio.y) * 0.5;
  vec2 dispersionDirection = vec2(-sin(uAngle), cos(uAngle));
  vec2 redOffset = dispersionDirection * dispersionStrength * texelSize * -0.7;
  vec2 blueOffset = dispersionDirection * dispersionStrength * texelSize * 0.7;

  vec3 channelColors = vec3(0.0);
  float totalWeight = 0.0;
  bool hasNoise = uNoise > 0.0;
  float noiseInfluence = uNoise * 0.3;

  for (int i = 0; i < SAMPLES; i++) {
    float fi = float(i);
    float angle = fi * INV_SAMPLES * PI2;
    vec2 circleDir = vec2(cos(angle), sin(angle));
    float randomOffset = rand(vec2(fi, vUv.x + vUv.y)) * 0.5 + 0.5;
    if (hasNoise) {
      float noiseValue = noise(vUv + vec2(fi * 0.1));
      randomOffset += noiseValue * noiseInfluence;
    }
    randomOffset = clamp(randomOffset, 0.1, 1.0);
    vec2 baseSampleOffset = circleDir * baseRadius * randomOffset;
    float baseWeight = 1.0 - smoothstep(0.0, 1.0, length(baseSampleOffset) / max(baseRadius, 1e-6));
    if (hasNoise) {
      float weightNoise = noise(vUv + vec2(fi * 0.05 + 13.7));
      baseWeight *= (1.0 + weightNoise * uNoise * 0.2);
    }
    baseWeight = max(baseWeight, 0.0);
    vec2 sampleCoord = clamp(scaledTextureCoord + baseSampleOffset, 0.0, 1.0);
    vec4 centerSample = texture2D(uTexture, sampleCoord);
    vec4 redSample = texture2D(uTexture, clamp(sampleCoord + redOffset, 0.0, 1.0));
    vec4 blueSample = texture2D(uTexture, clamp(sampleCoord + blueOffset, 0.0, 1.0));
    channelColors.r += redSample.r * redSample.a * baseWeight;
    channelColors.g += centerSample.g * centerSample.a * baseWeight;
    channelColors.b += blueSample.b * blueSample.a * baseWeight;
    totalWeight += baseWeight;
  }

  vec4 fallbackColor = texture2D(uTexture, scaledTextureCoord);
  channelColors = (totalWeight > 0.0) ? channelColors / totalWeight : fallbackColor.rgb * fallbackColor.a;

  if (hasNoise) {
    float finalNoise = noise(vUv * 10.0 + vec2(31.4, 17.2));
    float luminance = dot(channelColors, LUMA_WEIGHTS);
    float noiseStrength = uNoise;
    int blendMode = int(uNoiseBlend + 0.5);
    if (blendMode > 0) noiseStrength *= calculateNoiseLuminanceFactor(luminance, blendMode);
    channelColors = clamp(channelColors + vec3(finalNoise * noiseStrength * 0.1), 0.0, 1.0);
  }
  gl_FragColor = vec4(channelColors * uBrightness, 1.0);
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) ?? "shader");
  return sh;
}

export default function UnfocusedMedia({
  video,
  poster,
  section,
  parallax = 15,
  brightness = 1,
  className,
  style,
}: {
  video: string;
  poster: string;
  /** element whose scroll position drives the effect */
  section: React.RefObject<HTMLElement | null>;
  parallax?: number;
  brightness?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [webgl, setWebgl] = useState(true);
  const [sharp, setSharp] = useState(false); // near focus: show the plain video, GPU idle
  const { y, scale } = useMediaParallax(wrap, parallax);

  useEffect(() => {
    const c = canvas.current;
    const v = vid.current;
    if (!c || !v) return;
    const gl = c.getContext("webgl", { premultipliedAlpha: false, antialias: false });
    if (!gl) {
      setWebgl(false);
      return;
    }
    let prog: WebGLProgram;
    try {
      prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link");
    } catch {
      setWebgl(false);
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const U = {
      media: u("uMediaSize"),
      panel: u("uPanelSize"),
      blur: u("uBlur"),
      falloff: u("uFalloff"),
      falloffType: u("uFalloffType"),
      angle: u("uAngle"),
      dispersion: u("uDispersion"),
      noise: u("uNoise"),
      noiseBlend: u("uNoiseBlend"),
      scale: u("uScale"),
      origin: u("uOrigin"),
      brightness: u("uBrightness"),
    };
    gl.uniform1f(U.brightness, brightness);
    gl.uniform1f(U.falloff, SETTINGS.falloff);
    gl.uniform1f(U.falloffType, SETTINGS.falloffType);
    gl.uniform1f(U.angle, SETTINGS.angle);
    gl.uniform1f(U.noiseBlend, SETTINGS.noiseBlend);
    gl.uniform2f(U.origin, SETTINGS.origin[0], SETTINGS.origin[1]);

    // spring-smoothed amount: 1 = unfocused, 0 = sharp (stiffness 500, damping 60, mass 1)
    let amount = 1;
    let vel = 0;
    let visible = false;
    let raf = 0;
    let prev = performance.now();
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "200px 0px" });
    io.observe(c);

    // The blur is rendered at reduced resolution (it is blurred anyway), stepping up as it
    // sharpens; uPanelSize stays the CSS size so the blur radius looks the same at any step.
    let cssW = 1;
    let cssH = 1;
    let res = 0;
    const setRes = (r: number) => {
      if (r === res) return;
      res = r;
      c.width = Math.max(1, Math.round(cssW * r));
      c.height = Math.max(1, Math.round(cssH * r));
      gl.viewport(0, 0, c.width, c.height);
    };
    const resize = () => {
      const r = c.getBoundingClientRect();
      cssW = r.width;
      cssH = r.height;
      const keep = res || 0.35;
      res = 0;
      setRes(keep);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    let lastFrameTime = -1;
    let isSharp = false;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (!visible || v.readyState < 2) return;

      // target from the section: its top entering at the bottom (0) → its top at the top (1)
      const sec = section.current;
      let target = 1;
      if (sec) {
        const vh = window.innerHeight;
        const top = sec.getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, (vh - top) / vh));
        target = 1 - progress;
      }
      const force = 500 * (target - amount) - 60 * vel;
      vel += force * dt;
      amount += vel * dt;
      const a = Math.max(0, Math.min(1, amount));

      // almost in focus: hand over to the plain video and skip all GPU work
      const nowSharp = a < 0.03;
      if (nowSharp !== isSharp) {
        isSharp = nowSharp;
        setSharp(nowSharp);
        lastFrameTime = -1;
      }
      if (isSharp) return;

      setRes(a > 0.45 ? 0.35 : a > 0.2 ? 0.5 : a > 0.08 ? 0.7 : 1);
      // upload a video frame only when it changed (video ~30fps, screen 60–120fps)
      if (v.currentTime !== lastFrameTime) {
        lastFrameTime = v.currentTime;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, v);
      }
      gl.uniform2f(U.media, v.videoWidth, v.videoHeight);
      gl.uniform2f(U.panel, cssW, cssH);
      gl.uniform1f(U.blur, SETTINGS.blur * a);
      gl.uniform1f(U.dispersion, SETTINGS.dispersion * a);
      gl.uniform1f(U.noise, SETTINGS.noise * a);
      gl.uniform1f(U.scale, SETTINGS.scale * a);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [section, brightness]);

  return (
    <div ref={wrap} className={className} style={{ overflow: "hidden", ...style }}>
      <motion.div style={{ position: "absolute", inset: 0, y, scale }}>
        <video
          ref={vid}
          className="cover"
          src={video}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          style={{ position: "absolute", inset: 0, filter: brightness !== 1 ? `brightness(${brightness})` : undefined }}
        />
        {webgl && (
          <canvas
            ref={canvas}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              display: "block",
              opacity: sharp ? 0 : 1,
              transition: "opacity 0.25s ease",
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
