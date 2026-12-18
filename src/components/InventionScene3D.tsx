"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import { Component, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import SceneFallback from "@/components/SceneFallback";

/** Electric Cyan, Emerald, Warm Gold — the three "live prototype" channels. */
const PALETTE = ["#06b6d4", "#10b981", "#f59e0b"] as const;
const TAU = Math.PI * 2;

type Pointer = { x: number; y: number };

/* ------------------------------------------------------------------ helpers */

/** Deterministic PRNG so the procedural geometry is identical on every load. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** 0→1 "power" of a channel: each colour switches on in turn, with a slight electrical flicker while lit. */
function channelPower(t: number, phase: number) {
  const wave = 0.5 + 0.5 * Math.sin(t * 1.35 - phase * TAU);
  const on = smoothstep(0.35, 0.75, wave);
  const flicker = 0.92 + 0.08 * Math.sin(t * 37 + phase * 11);
  return on * flicker;
}

/* --------------------------------------------------------------- the core */

const tmpColor = new THREE.Color();
const paletteColors = PALETTE.map((c) => new THREE.Color(c));

function EnergyCore() {
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    // Blend the core's glow towards whichever channel is currently brightest.
    const powers = PALETTE.map((_, i) => channelPower(t, i / 3));
    const total = powers.reduce((a, b) => a + b, 0) || 1;
    tmpColor.setRGB(0, 0, 0);
    paletteColors.forEach((c, i) => {
      tmpColor.r += (c.r * powers[i]) / total;
      tmpColor.g += (c.g * powers[i]) / total;
      tmpColor.b += (c.b * powers[i]) / total;
    });
    if (mat.current) {
      mat.current.emissive.lerp(tmpColor, 0.12);
      mat.current.emissiveIntensity = 0.85 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.4));
    }
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.6;
      mesh.current.rotation.x += delta * 0.25;
      mesh.current.scale.setScalar(1 + 0.04 * Math.sin(t * 2.4));
    }
  });

  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[0.46, 2]} />
      <meshStandardMaterial
        ref={mat}
        color="#0b1220"
        emissive={PALETTE[0]}
        emissiveIntensity={1}
        roughness={0.35}
        metalness={0.2}
        flatShading
        toneMapped={false}
      />
    </mesh>
  );
}

/** Metallic gyroscope armature + glass shell with a faint circuit lattice. */
function CoreHousing() {
  const gyro = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!gyro.current) return;
    gyro.current.rotation.x += delta * 0.35;
    gyro.current.rotation.z += delta * 0.22;
  });

  return (
    <>
      <group ref={gyro}>
        {[
          [0, 0, 0],
          [Math.PI / 2, 0, 0],
          [0, Math.PI / 2, Math.PI / 4],
        ].map((rot, i) => (
          <mesh key={i} rotation={rot as [number, number, number]}>
            <torusGeometry args={[0.78 + i * 0.07, 0.035, 20, 96]} />
            <meshStandardMaterial color="#cbd5e1" metalness={1} roughness={0.22} envMapIntensity={1.4} />
          </mesh>
        ))}
      </group>

      {/* Glass shell */}
      <mesh>
        <sphereGeometry args={[1.12, 64, 64]} />
        <meshPhysicalMaterial
          color="#a5f3fc"
          transparent
          opacity={0.09}
          roughness={0.05}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={1.6}
          depthWrite={false}
        />
      </mesh>
      {/* Circuit lattice etched into the glass */}
      <mesh>
        <icosahedronGeometry args={[1.14, 2]} />
        <meshBasicMaterial color={PALETTE[0]} wireframe transparent opacity={0.11} toneMapped={false} />
      </mesh>
    </>
  );
}

/* ---------------------------------------------------------------- rings */

function GlowRing({ radius, color, tilt, speed }: { radius: number; color: string; tilt: [number, number, number]; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * speed;
  });
  return (
    <mesh ref={ref} rotation={tilt}>
      <torusGeometry args={[radius, 0.008, 8, 200]} />
      <meshBasicMaterial color={color} transparent opacity={0.75} toneMapped={false} />
    </mesh>
  );
}

/** A broken, PCB-style ring: arc traces with gaps, radial pins and solder pads. */
function CircuitRing({ radius, color, tilt, speed, seed }: { radius: number; color: string; tilt: [number, number, number]; speed: number; seed: number }) {
  const ref = useRef<THREE.Group>(null);
  const pads = useRef<THREE.InstancedMesh>(null);

  const { lines, padPositions } = useMemo(() => {
    const rand = mulberry32(seed);
    const pts: number[] = [];
    const padPos: THREE.Vector3[] = [];
    const segments = 56;
    for (let i = 0; i < segments; i++) {
      if (rand() < 0.3) continue; // gap in the trace
      const a0 = (i / segments) * TAU;
      const a1 = ((i + 0.78) / segments) * TAU;
      const steps = 4;
      for (let s = 0; s < steps; s++) {
        const u0 = a0 + ((a1 - a0) * s) / steps;
        const u1 = a0 + ((a1 - a0) * (s + 1)) / steps;
        pts.push(Math.cos(u0) * radius, 0, Math.sin(u0) * radius, Math.cos(u1) * radius, 0, Math.sin(u1) * radius);
      }
      if (rand() < 0.38) {
        const r2 = radius + (rand() < 0.5 ? -1 : 1) * (0.1 + rand() * 0.08);
        pts.push(Math.cos(a0) * radius, 0, Math.sin(a0) * radius, Math.cos(a0) * r2, 0, Math.sin(a0) * r2);
        padPos.push(new THREE.Vector3(Math.cos(a0) * r2, 0, Math.sin(a0) * r2));
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return { lines: geo, padPositions: padPos };
  }, [radius, seed]);

  useEffect(() => {
    const mesh = pads.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    padPositions.forEach((p, i) => mesh.setMatrixAt(i, m.makeTranslation(p.x, p.y, p.z)));
    mesh.instanceMatrix.needsUpdate = true;
  }, [padPositions]);

  useEffect(() => () => lines.dispose(), [lines]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * speed;
  });

  return (
    <group rotation={tilt}>
      <group ref={ref}>
        <lineSegments geometry={lines}>
          <lineBasicMaterial color={color} transparent opacity={0.55} toneMapped={false} />
        </lineSegments>
        <instancedMesh ref={pads} args={[undefined, undefined, padPositions.length]}>
          <boxGeometry args={[0.045, 0.045, 0.045]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </instancedMesh>
      </group>
    </group>
  );
}

/* --------------------------------------------------------- energy nodes */

const NODE_COUNT = 14;

function EnergyNodes() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const orbits = useMemo(() => {
    const rand = mulberry32(7);
    return Array.from({ length: NODE_COUNT }, (_, i) => ({
      radius: 1.6 + rand() * 1.0,
      speed: (0.18 + rand() * 0.3) * (rand() < 0.5 ? 1 : -1),
      phase: rand() * TAU,
      incline: (rand() - 0.5) * 1.3,
      bob: 0.1 + rand() * 0.15,
      size: 0.045 + rand() * 0.05,
      channel: i % 3,
    }));
  }, []);

  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    orbits.forEach((o, i) => mesh.setColorAt(i, paletteColors[o.channel]));
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [orbits]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    orbits.forEach((o, i) => {
      const a = o.phase + t * o.speed;
      const power = channelPower(t, o.channel / 3);
      dummy.position.set(Math.cos(a) * o.radius, Math.sin(a) * o.radius * o.incline * 0.5 + Math.sin(t * 1.3 + o.phase) * o.bob, Math.sin(a) * o.radius);
      dummy.rotation.set(t * 0.9 + o.phase, t * 0.6, 0);
      dummy.scale.setScalar(o.size * (0.75 + 0.6 * power));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, NODE_COUNT]}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

/* ------------------------------------------------------- pulsing lights */

function PulseLight({ color, channel, radius, speed }: { color: string; channel: number; radius: number; speed: number }) {
  const light = useRef<THREE.PointLight>(null);
  const bulb = useRef<THREE.Mesh>(null);
  const bulbMat = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const power = channelPower(t, channel / 3);
    const a = t * speed + (channel / 3) * TAU;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a * 1.4) * 0.6;
    const z = Math.sin(a) * radius;
    light.current?.position.set(x, y, z);
    bulb.current?.position.set(x, y, z);
    if (light.current) light.current.intensity = 0.6 + power * 22;
    if (bulb.current) bulb.current.scale.setScalar(0.5 + power * 0.7);
    if (bulbMat.current) bulbMat.current.opacity = 0.2 + power * 0.8;
  });

  return (
    <>
      <pointLight ref={light} color={color} distance={9} decay={2} />
      <mesh ref={bulb}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial ref={bulbMat} color={color} transparent toneMapped={false} />
      </mesh>
    </>
  );
}

/* ---------------------------------------------------------------- rig */

function Rig({ pointer, animate, children }: { pointer: RefObject<Pointer>; animate: boolean; children: ReactNode }) {
  const parallax = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    const p = pointer.current;
    if (parallax.current) {
      // Ease towards the pointer for a smooth parallax, never snapping.
      const k = 1 - Math.exp(-delta * 3);
      parallax.current.rotation.x += (-p.y * 0.35 - parallax.current.rotation.x) * k;
      parallax.current.rotation.y += (p.x * 0.5 - parallax.current.rotation.y) * k;
      parallax.current.position.x += (p.x * 0.18 - parallax.current.position.x) * k;
      parallax.current.position.y += (p.y * 0.12 - parallax.current.position.y) * k;
    }
    if (animate && spin.current) spin.current.rotation.y += delta * 0.16;
  });
  return (
    <group ref={parallax}>
      <group ref={spin} rotation={[0.18, 0, -0.08]}>
        {children}
      </group>
    </group>
  );
}

function InventionCore({ pointer, animate }: { pointer: RefObject<Pointer>; animate: boolean }) {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 4, 5]} intensity={0.6} />

      {/* Studio reflections built from light panels: no HDR download needed. */}
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={3} color={PALETTE[0]} position={[-4, 2, 3]} scale={[4, 1.5, 1]} />
        <Lightformer form="rect" intensity={2.5} color={PALETTE[2]} position={[4, -1, 3]} scale={[3, 1.5, 1]} />
        <Lightformer form="ring" intensity={2} color={PALETTE[1]} position={[0, 4, -3]} scale={2.5} />
        <Lightformer form="rect" intensity={1.2} color="#ffffff" position={[0, 0, 6]} scale={[6, 6, 1]} />
      </Environment>

      <Rig pointer={pointer} animate={animate}>
        <EnergyCore />
        <CoreHousing />

        <GlowRing radius={1.72} color={PALETTE[0]} tilt={[Math.PI / 2.3, 0.2, 0]} speed={0.25} />
        <GlowRing radius={2.08} color={PALETTE[2]} tilt={[Math.PI / 1.8, -0.35, 0.4]} speed={-0.18} />
        <CircuitRing radius={1.5} color={PALETTE[1]} tilt={[0.35, 0, 0.25]} speed={0.22} seed={11} />
        <CircuitRing radius={2.35} color={PALETTE[0]} tilt={[-0.25, 0, -0.5]} speed={-0.12} seed={23} />

        <EnergyNodes />
        {PALETTE.map((color, i) => (
          <PulseLight key={color} color={color} channel={i} radius={1.95 + i * 0.12} speed={0.35 + i * 0.07} />
        ))}
      </Rig>

      <Sparkles count={70} scale={[6, 4.5, 4]} size={2.2} speed={0.35} opacity={0.7} color={PALETTE[0]} />
      <Sparkles count={35} scale={[5, 4, 3]} size={1.8} speed={0.25} opacity={0.6} color={PALETTE[2]} />
    </>
  );
}

/* -------------------------------------------------------- public wrapper */

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <SceneFallback /> : this.props.children;
  }
}

/* -------------------------------------------------- capability gating */

/** Software rasterisers (no usable GPU) would freeze the page; they get the CSS core instead. */
const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render/i;
/** Minimum sustained frame rate (after shader warm-up) for keeping the live 3D scene. */
const MIN_FPS = 20;
const WARMUP_FRAMES = 20;
const PROBE_MS = 2000;

const CONTEXT_ATTRIBUTES = {
  antialias: true,
  alpha: true,
  powerPreference: "high-performance",
  failIfMajorPerformanceCaveat: true,
} as const;

/**
 * Runs once, before the scene mounts: uses a throwaway WebGL context to reject browsers that
 * have no WebGL, would fall back to a software renderer, or flag a major performance caveat.
 */
function canRun3D(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2", CONTEXT_ATTRIBUTES) ?? canvas.getContext("webgl", CONTEXT_ATTRIBUTES)) as
      | WebGL2RenderingContext
      | WebGLRenderingContext
      | null;
    if (!gl) return false;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !SOFTWARE_RENDERER.test(renderer);
  } catch {
    return false;
  }
}

/** Measures real frame rate once shaders have compiled; reports devices that can't keep up. */
function FpsProbe({ onSlow }: { onSlow: () => void }) {
  const state = useRef({ frames: 0, start: 0, done: false });
  useFrame(() => {
    const s = state.current;
    if (s.done) return;
    s.frames += 1;
    if (s.frames === WARMUP_FRAMES) s.start = performance.now();
    if (s.frames <= WARMUP_FRAMES) return;
    const elapsed = performance.now() - s.start;
    if (elapsed < PROBE_MS) return;
    s.done = true;
    const fps = ((s.frames - WARMUP_FRAMES) * 1000) / elapsed;
    if (fps < MIN_FPS) onSlow();
  });
  return null;
}

export default function InventionScene3D() {
  const wrapper = useRef<HTMLDivElement>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0 });
  // This component only ever renders in the browser (dynamic import with ssr: false).
  const [mode, setMode] = useState<"3d" | "fallback">(() => (canRun3D() ? "3d" : "fallback"));
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // Page-wide pointer parallax (the canvas itself ignores pointer events so scrolling stays native).
  useEffect(() => {
    if (reducedMotion || mode !== "3d") return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion, mode]);

  // Only render frames while the scene is visible.
  useEffect(() => {
    const node = wrapper.current;
    if (!node) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { rootMargin: "100px" });
    io.observe(node);
    const onVis = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const frameloop = reducedMotion ? "demand" : onScreen && tabVisible ? "always" : "never";

  return (
    <div ref={wrapper} aria-hidden className="pointer-events-none absolute inset-0" data-scene-mode={mode}>
      {mode === "fallback" ? (
        <SceneFallback />
      ) : (
        <SceneErrorBoundary>
          <Canvas
            frameloop={frameloop}
            dpr={[1, 1.75]}
            camera={{ position: [0, 0, 7], fov: 40 }}
            gl={(defaults) => {
              const renderer = new THREE.WebGLRenderer({ ...defaults, ...CONTEXT_ATTRIBUTES });
              // Per three.js guidance: skip shader-log checks in production (faster compile, and no
              // benign driver warnings such as ANGLE/D3D "X4122" in the console).
              renderer.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
              return renderer;
            }}
            style={{ pointerEvents: "none" }}
          >
            {!reducedMotion && <FpsProbe onSlow={() => setMode("fallback")} />}
            <InventionCore pointer={pointer} animate={!reducedMotion} />
          </Canvas>
        </SceneErrorBoundary>
      )}
    </div>
  );
}
