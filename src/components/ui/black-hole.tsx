'use client'

import { type RefObject, useEffect, useRef } from 'react'

interface BlackHoleProps {
  /**
   * Element the hole is centred on and sized to (its width is the hole's
   * diameter). Falls back to the centre of the canvas.
   */
  anchorRef?: RefObject<HTMLElement | null>
  /** Brightest part of the light. */
  coreColor?: string
  /** Tint of the faint outer light. */
  edgeColor?: string
  /** Overall brightness of the light. */
  intensity?: number
  /** Animation speed multiplier. */
  speed?: number
  /** How strongly the light bends around the hole (Einstein ring size). */
  lensing?: number
  /** Brightness of the thin photon ring at the edge of the hole. */
  ringIntensity?: number
  /** How strongly the smoke strands twist around the cursor, 0 to disable. */
  cursorInfluence?: number
  maxDevicePixelRatio?: number
  className?: string
}

const VERTEX = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`

// Everything is measured in units of the hole's radius, centred on the hole.
const FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uCenter;
uniform float uRadius;
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseActive;
uniform vec3 uCore;
uniform vec3 uEdge;
uniform float uIntensity;
uniform float uLensing;
uniform float uRing;

out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) {
    value += amp * noise(p);
    p = rot * p;
    amp *= 0.5;
  }
  return value;
}

// Smoky band of light lying roughly along the x axis.
float smokeBand(vec2 s, float t) {
  float tilt = 0.12 * sin(t * 0.15);
  float cs = cos(tilt);
  float sn = sin(tilt);
  s = mat2(cs, -sn, sn, cs) * s;

  float y0 = 0.3 * sin(t * 0.21);
  // Opposite drift above and below the band, blended smoothly across the
  // centre (a hard sign() switch leaves a visible seam).
  float dy = s.y - y0;
  float flow = dy / (abs(dy) + 0.6);
  float n = fbm(vec2(s.x * 0.35 - t * 0.25 * flow, (s.y - y0) * 1.2 + t * 0.05));
  float detail = fbm(vec2(s.x * 0.8 + t * 0.4, (s.y - y0) * 3.0 - t * 0.1));

  float y = s.y - y0 + (n - 0.5) * 0.9;
  float width = 0.18 + 0.38 * detail;
  float band = exp(-(y * y) / (width * width));
  float light = band * (0.4 + 1.1 * detail * detail);

  // A few bright knots drifting along the band.
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float ang = t * (0.22 + 0.05 * fi) + fi * 1.7;
    vec2 knot = vec2(cos(ang) * (2.0 + 0.45 * fi), y0 + sin(ang) * 0.22);
    vec2 d = s - knot;
    light += 0.018 / (dot(d, d) * 2.5 + 0.02);
  }

  return light * (1.0 - smoothstep(7.0, 13.0, abs(s.x)));
}

void main() {
  vec2 p = (gl_FragCoord.xy - uCenter) / uRadius;
  float r = max(length(p), 1e-3);

  // Cursor: twist the smoke strands locally around the pointer. Only the light
  // is distorted; the hole and its ring stay put.
  vec2 toMouse = p - uMouse;
  float swirl = exp(-dot(toMouse, toMouse) / 0.45) * uMouseActive;
  float ang = swirl * 1.1;
  vec2 pw = uMouse + mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * toMouse;
  float rw = max(length(pw), 1e-3);

  // Gravitational lensing: sample the source closer to the hole, so the band
  // that passes behind it is bent up and over into an arc.
  vec2 s = pw - (pw / rw) * (uLensing / rw);
  float magnification = 1.0 + 0.25 * uLensing / (r * r);

  float light = smokeBand(s, uTime) * magnification * uIntensity;
  float tone = 1.0 - exp(-light * 2.0);
  tone = pow(tone, 1.45);

  vec3 color = mix(uEdge, uCore, smoothstep(0.25, 0.95, tone)) * tone;

  // The hole itself, with a soft shadow just outside its edge.
  float hole = smoothstep(1.0, 1.015, r);
  float shadow = smoothstep(1.0, 1.35, r);
  color *= hole * shadow;

  // Thin photon ring, brighter where the light reaches it.
  // Wide and faint so it reads as a glow hugging the edge, not a hard line.
  float ring = exp(-pow((r - 1.02) / 0.035, 2.0));
  vec3 ringColor = mix(uEdge, uCore, tone);
  color += ringColor * ring * uRing * (0.05 + 0.45 * tone);

  outColor = vec4(color, 1.0);
}`

const UNIFORMS = [
  'uCenter',
  'uRadius',
  'uTime',
  'uMouse',
  'uMouseActive',
  'uCore',
  'uEdge',
  'uIntensity',
  'uLensing',
  'uRing',
] as const

type Uniform = (typeof UNIFORMS)[number]

const hexToRgb = (hex: string): [number, number, number] => {
  const value = hex.replace('#', '')
  const full =
    value.length === 3
      ? value
          .split('')
          .map((c) => c + c)
          .join('')
      : value
  const int = Number.parseInt(full, 16)
  return [
    ((int >> 16) & 255) / 255,
    ((int >> 8) & 255) / 255,
    (int & 255) / 255,
  ]
}

const compile = (gl: WebGL2RenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

/** WebGL black hole: smoky light lensed around a dark sphere. */
const BlackHole = ({
  anchorRef,
  coreColor = '#FFFFFF',
  edgeColor = '#4ADE80',
  intensity = 1,
  speed = 1,
  lensing = 1.3,
  ringIntensity = 1,
  cursorInfluence = 1,
  maxDevicePixelRatio = 1.5,
  className = '',
}: BlackHoleProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const settings = useRef({
    coreColor,
    edgeColor,
    intensity,
    speed,
    lensing,
    ringIntensity,
    cursorInfluence,
  })
  settings.current = {
    coreColor,
    edgeColor,
    intensity,
    speed,
    lensing,
    ringIntensity,
    cursorInfluence,
  }

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const gl = canvas.getContext('webgl2', {
      antialias: false,
      premultipliedAlpha: false,
    })
    if (!gl) return

    const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX)
    const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT)
    if (!vertex || !fragment) return
    const program = gl.createProgram()
    gl.attachShader(program, vertex)
    gl.attachShader(program, fragment)
    gl.linkProgram(program)
    gl.deleteShader(vertex)
    gl.deleteShader(fragment)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program))
      gl.deleteProgram(program)
      return
    }

    const uniforms = Object.fromEntries(
      UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]),
    ) as Record<Uniform, WebGLUniformLocation | null>

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    )
    const position = gl.getAttribLocation(program, 'aPosition')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    let dpr = 1
    let raf = 0
    let visible = true
    let time = 12
    let last = performance.now()
    // Pointer in client px; `x`/`y` are the smoothed position in hole radii.
    const mouse = {
      clientX: 0,
      clientY: 0,
      inside: false,
      x: 0,
      y: 0,
      active: 0,
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, maxDevicePixelRatio)
      const { width, height } = container.getBoundingClientRect()
      canvas.width = Math.max(1, Math.round(width * dpr))
      canvas.height = Math.max(1, Math.round(height * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    const draw = () => {
      const s = settings.current
      const box = container.getBoundingClientRect()
      const anchor = anchorRef?.current?.getBoundingClientRect()
      const cx = anchor
        ? anchor.left + anchor.width / 2 - box.left
        : box.width / 2
      const cy = anchor
        ? anchor.top + anchor.height / 2 - box.top
        : box.height / 2
      const radius = anchor
        ? anchor.width / 2
        : Math.min(box.width, box.height) / 6

      const inside =
        mouse.inside &&
        mouse.clientX >= box.left &&
        mouse.clientX <= box.right &&
        mouse.clientY >= box.top &&
        mouse.clientY <= box.bottom
      const tx = (mouse.clientX - box.left - cx) / radius
      const ty = -(mouse.clientY - box.top - cy) / radius
      // Jump to the pointer when it re-enters, so strands don't sweep across.
      if (mouse.active < 0.01 && inside) {
        mouse.x = tx
        mouse.y = ty
      }
      mouse.x += (tx - mouse.x) * 0.08
      mouse.y += (ty - mouse.y) * 0.08
      mouse.active += ((inside ? 1 : 0) - mouse.active) * 0.05

      // biome-ignore lint/correctness/useHookAtTopLevel: WebGL call, not a React hook
      gl.useProgram(program)
      gl.uniform2f(uniforms.uCenter, cx * dpr, (box.height - cy) * dpr)
      gl.uniform1f(uniforms.uRadius, Math.max(1, radius * dpr))
      gl.uniform1f(uniforms.uTime, time)
      gl.uniform2f(uniforms.uMouse, mouse.x, mouse.y)
      gl.uniform1f(uniforms.uMouseActive, mouse.active * s.cursorInfluence)
      gl.uniform3fv(uniforms.uCore, hexToRgb(s.coreColor))
      gl.uniform3fv(uniforms.uEdge, hexToRgb(s.edgeColor))
      gl.uniform1f(uniforms.uIntensity, s.intensity)
      gl.uniform1f(uniforms.uLensing, s.lensing)
      gl.uniform1f(uniforms.uRing, s.ringIntensity)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const tick = (now: number) => {
      raf = 0
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      time += dt * settings.current.speed
      draw()
      if (visible) raf = requestAnimationFrame(tick)
    }

    const start = () => {
      if (raf || reduceMotion) return
      last = performance.now()
      raf = requestAnimationFrame(tick)
    }

    const onPointerMove = (event: PointerEvent) => {
      mouse.clientX = event.clientX
      mouse.clientY = event.clientY
      mouse.inside = event.pointerType === 'mouse'
    }
    const onPointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) mouse.inside = false
    }

    resize()
    draw()

    const resizeObserver = new ResizeObserver(() => {
      resize()
      draw()
    })
    resizeObserver.observe(container)

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    })
    intersection.observe(container)

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerout', onPointerOut)
    start()

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      intersection.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerout', onPointerOut)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [anchorRef, maxDevicePixelRatio])

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none relative h-full w-full overflow-hidden ${className}`.trim()}
    >
      {/* biome-ignore lint/a11y/noAriaHiddenOnFocusable: decorative canvas, not focusable */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full"
        aria-hidden="true"
      />
    </div>
  )
}

export default BlackHole
