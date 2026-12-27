import { Component, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

const TUBE = 0.27;

/** The spine of the letter G: an open ring that turns inward into a bar. */
function buildGCurve() {
  const pts: THREE.Vector3[] = [];
  const rad = (d: number) => (d * Math.PI) / 180;
  for (let a = 48; a <= 345; a += 3) pts.push(new THREE.Vector3(Math.cos(rad(a)), Math.sin(rad(a)), 0));
  const p0 = new THREE.Vector2(Math.cos(rad(345)), Math.sin(rad(345)));
  const c = new THREE.Vector2(1.045, 0.07);
  const p1 = new THREE.Vector2(0.72, 0.07);
  for (let i = 1; i <= 12; i++) {
    const t = i / 12;
    const x = (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * c.x + t * t * p1.x;
    const y = (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * c.y + t * t * p1.y;
    pts.push(new THREE.Vector3(x, y, 0));
  }
  for (let x = 0.66; x >= 0.1; x -= 0.06) pts.push(new THREE.Vector3(x, 0.07, 0));
  return new THREE.CatmullRomCurve3(pts, false, "centripetal");
}

type Pointer = { x: number; y: number };

function Letter({ pathname, reduce, pointer }: { pathname: string; reduce: boolean; pointer: RefObject<Pointer> }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);
  const born = useRef(0);
  const { viewport } = useThree();

  const { geometry, start, end } = useMemo(() => {
    const curve = buildGCurve();
    return {
      geometry: new THREE.TubeGeometry(curve, 360, TUBE, 40, false),
      start: curve.getPoint(0),
      end: curve.getPoint(1),
    };
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state, rawDelta) => {
    const g = group.current;
    const s = spin.current;
    if (!g || !s) return;
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const k = 1 - Math.exp(-delta * 3.2);

    const vh = window.innerHeight || 1;
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    const top = THREE.MathUtils.clamp(1 - y / vh, 0, 1);
    const bottom = THREE.MathUtils.clamp(1 - (max - y) / vh, 0, 1);
    const atBottom = bottom > top;

    const narrow = viewport.width < 5.4;
    const home = pathname === "/";
    const fit = Math.min(1, viewport.width / 6.2);

    // Where the letter rests: big beside the home headline, tucked to the
    // side on inner pages, and back again beside the closing call to action.
    let tx: number;
    let ty: number;
    let ts: number;
    if (atBottom) {
      tx = narrow ? viewport.width * 0.24 : viewport.width * 0.3;
      ty = narrow ? -viewport.height * 0.1 : 0.1;
      ts = narrow ? 0.44 : 0.92;
    } else if (home) {
      tx = narrow ? viewport.width * 0.08 : viewport.width * 0.27;
      ty = narrow ? viewport.height * 0.25 : 0.12;
      ts = narrow ? 0.9 * fit + 0.16 : 1.12;
    } else {
      tx = narrow ? viewport.width * 0.2 : viewport.width * 0.3;
      ty = narrow ? viewport.height * 0.27 : 0.35;
      ts = narrow ? 0.55 : 0.92;
    }

    born.current = Math.min(1, born.current + delta / 1.8);
    const intro = 1 - Math.pow(1 - born.current, 4);

    g.position.x += (tx - g.position.x) * k;
    g.position.y += (ty + (atBottom ? 0 : (1 - top) * 1.4) - g.position.y) * k;
    const scale = ts * (0.4 + 0.6 * intro);
    g.scale.setScalar(g.scale.x + (scale - g.scale.x) * k);

    const p = pointer.current ?? { x: 0, y: 0 };
    const sway = reduce ? 0 : 1;
    const ry = -0.35 + p.x * 0.55 + Math.sin(t * 0.45) * 0.28 * sway + (y / vh) * 1.6 + (1 - intro) * -2.4;
    const rx = 0.12 - p.y * 0.32 + Math.sin(t * 0.33) * 0.1 * sway;
    s.rotation.y += (ry - s.rotation.y) * k;
    s.rotation.x += (rx - s.rotation.x) * k;
    s.position.y = Math.sin(t * 0.8) * 0.06 * sway;

    if (orbit.current && !reduce) {
      orbit.current.rotation.z = t * 0.12;
      orbit.current.rotation.y = Math.sin(t * 0.2) * 0.3;
    }
  });

  return (
    <group ref={group} scale={0.4}>
      <group ref={spin}>
        <group position={[-0.04, 0.02, 0]} scale={1.18}>
          <mesh geometry={geometry}>
            <meshPhysicalMaterial
              color="#ece6dc"
              metalness={1}
              roughness={0.11}
              clearcoat={1}
              clearcoatRoughness={0.08}
              iridescence={0.55}
              iridescenceIOR={1.6}
              envMapIntensity={1.35}
            />
          </mesh>
          {[start, end].map((p, i) => (
            <mesh key={i} position={p}>
              <sphereGeometry args={[TUBE, 40, 40]} />
              <meshPhysicalMaterial
                color="#ece6dc"
                metalness={1}
                roughness={0.11}
                clearcoat={1}
                clearcoatRoughness={0.08}
                iridescence={0.55}
                iridescenceIOR={1.6}
                envMapIntensity={1.35}
              />
            </mesh>
          ))}
        </group>
      </group>

      <group ref={orbit} rotation={[1.1, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[2.05, 0.004, 8, 180]} />
          <meshBasicMaterial color="#f2ece2" transparent opacity={0.28} />
        </mesh>
        <mesh rotation={[0.5, 0.4, 0]}>
          <torusGeometry args={[2.45, 0.003, 8, 180]} />
          <meshBasicMaterial color="#f26a2e" transparent opacity={0.4} />
        </mesh>
        <mesh position={[2.05, 0, 0]}>
          <sphereGeometry args={[0.11, 32, 32]} />
          <meshStandardMaterial color="#f26a2e" emissive="#f2551c" emissiveIntensity={2.4} toneMapped={false} />
        </mesh>
        <mesh position={[-1.45, 1.45, 0]}>
          <sphereGeometry args={[0.07, 24, 24]} />
          <meshPhysicalMaterial color="#ece6dc" metalness={1} roughness={0.1} />
        </mesh>
        <mesh position={[-1.2, -2.13, 0]} rotation={[0.6, 0.4, 0.2]}>
          <torusGeometry args={[0.16, 0.06, 24, 60]} />
          <meshPhysicalMaterial color="#1a1614" metalness={1} roughness={0.18} clearcoat={1} />
        </mesh>
      </group>
    </group>
  );
}

function Stage({ pathname, reduce }: { pathname: string; reduce: boolean }) {
  const pointer = useRef<Pointer>({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -((e.clientY / window.innerHeight) * 2 - 1),
      };
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#0d0a09"]} />
        <Lightformer form="rect" intensity={7} color="#ff6a2b" position={[-6, 0.5, -1]} rotation-y={Math.PI / 2} scale={[9, 3.5, 1]} />
        <Lightformer form="rect" intensity={5} color="#fff4e8" position={[0, 6, 1]} rotation-x={Math.PI / 2} scale={[7, 2, 1]} />
        <Lightformer form="rect" intensity={3.5} color="#a9b9ff" position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[6, 1.6, 1]} />
        <Lightformer form="rect" intensity={2.5} color="#ffb070" position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer form="ring" intensity={6} color="#ffffff" position={[1.5, 1.5, 7]} scale={2.4} />
        <Lightformer form="rect" intensity={4} color="#ffffff" position={[-3, 2, 6]} scale={[0.5, 5, 1]} />
        <Lightformer form="rect" intensity={3} color="#ff8a4c" position={[4, -2.5, 5]} scale={[0.4, 4, 1]} />
      </Environment>
      <Letter pathname={pathname} reduce={reduce} pointer={pointer} />
    </>
  );
}

class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") ?? c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Shown when the device cannot draw 3D: a still, glowing mark. */
function Still() {
  return (
    <div className="absolute inset-0 flex items-center justify-center md:justify-end md:pr-[12vw]">
      <svg viewBox="0 0 64 64" className="h-[46vh] w-[46vh] opacity-80" aria-hidden="true">
        <path
          d="M45 20.5A17 17 0 1 0 48.4 36H33"
          fill="none"
          stroke="var(--foreground)"
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function Scene({ pathname }: { pathname: string }) {
  const [supported] = useState(hasWebGL);
  const [reduce] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [active, setActive] = useState(true);

  // The letter only shows at the top and bottom of a page; stop drawing in between.
  useEffect(() => {
    const check = () => {
      const vh = window.innerHeight;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - vh;
      setActive(y < vh * 1.05 || y > max - vh * 1.05);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  if (!supported) return <Still />;

  return (
    <Boundary fallback={<Still />}>
      <Canvas
        data-scene-ready
        dpr={[1, 1.6]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 0, 8], fov: 35, near: 1, far: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ position: "absolute", inset: 0 }}
      >
        <Stage pathname={pathname} reduce={reduce} />
      </Canvas>
    </Boundary>
  );
}
