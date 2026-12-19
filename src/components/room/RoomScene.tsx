"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Edges, Html } from "@react-three/drei";
import { useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { SCREEN_W } from "../pc/Desktop";

/* ------------------------------------------------------------------ *
 * Layout constants (world units). The room is a cut-away box: floor,
 * back wall (z = -5) and left wall (x = -5), viewed from front-right.
 * ------------------------------------------------------------------ */
const SCREEN_CENTER = new THREE.Vector3(0.5, 3.35, -3.735);
const SCREEN_SIZE = { w: 1.2, h: 0.9 };
/** drei <Html transform>: 1 world unit = 40px at scale 1. */
const HTML_SCALE = (SCREEN_SIZE.w * 40) / SCREEN_W;

const ROOM_CAM = new THREE.Vector3(7.4, 6.2, 9.4);
const ROOM_LOOK = new THREE.Vector3(-0.4, 2.2, -1.2);
/** Per-frame scratch vectors (module scope: mutated inside useFrame). */
const scratchPos = new THREE.Vector3();
const scratchLook = new THREE.Vector3();

type SceneProps = {
  focused: boolean;
  interactive: boolean;
  reduceMotion: boolean;
  lampOn: boolean;
  screenOn: boolean;
  onArrive: (arrived: boolean) => void;
  onMonitorClick: () => void;
  onLampToggle: () => void;
  screen: ReactNode;
};

export default function RoomScene(props: SceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: ROOM_CAM.toArray(), fov: 38, near: 0.05, far: 80 }}
      gl={{ antialias: true }}
      style={{ touchAction: "pan-y" }}
    >
      <color attach="background" args={["#07090c"]} />
      <fog attach="fog" args={["#07090c", 20, 34]} />
      <Rig focused={props.focused} reduceMotion={props.reduceMotion} onArrive={props.onArrive} />
      <Lights lampOn={props.lampOn} screenOn={props.screenOn} />
      <Room {...props} />
    </Canvas>
  );
}

/* ------------------------------------------------------------------ */
/* Camera                                                              */
/* ------------------------------------------------------------------ */

function Rig({
  focused,
  reduceMotion,
  onArrive,
}: {
  focused: boolean;
  reduceMotion: boolean;
  onArrive: (a: boolean) => void;
}) {
  const { camera, size } = useThree();
  const look = useRef(ROOM_LOOK.clone());
  const arrived = useRef(false);
  useFrame((state, dt) => {
    const tPos = scratchPos;
    const tLook = scratchLook;
    const cam = camera as THREE.PerspectiveCamera;
    const aspect = size.width / size.height;
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));

    if (focused) {
      // fit the screen inside the viewport, leaving room for the nav + controls
      const availH = Math.max(180, size.height - 150);
      const availW = Math.max(180, size.width - 32);
      const dH = (SCREEN_SIZE.h * size.height) / (2 * tanHalf * availH);
      const dW = (SCREEN_SIZE.w * size.width) / (2 * tanHalf * aspect * availW);
      tPos.copy(SCREEN_CENTER).setZ(SCREEN_CENTER.z + Math.max(dH, dW));
      tLook.copy(SCREEN_CENTER);
    } else {
      // pull back on narrow viewports so the whole room stays in frame
      const k = THREE.MathUtils.clamp(1.45 / aspect, 1, 2.1);
      tPos.copy(ROOM_CAM).sub(ROOM_LOOK).multiplyScalar(k).add(ROOM_LOOK);
      if (!reduceMotion) {
        tPos.x += state.pointer.x * 0.9;
        tPos.y += state.pointer.y * 0.5;
      }
      tLook.copy(ROOM_LOOK);
    }

    const a = reduceMotion ? 1 : 1 - Math.exp(-dt * (focused ? 3.4 : 2.4));
    cam.position.lerp(tPos, a);
    look.current.lerp(tLook, a);
    cam.lookAt(look.current);

    const dist = cam.position.distanceTo(tPos);
    const next = focused && (arrived.current ? dist < 0.3 : dist < 0.02);
    if (next !== arrived.current) {
      arrived.current = next;
      onArrive(next);
    }
  });

  return null;
}

/* ------------------------------------------------------------------ */
/* Lighting                                                            */
/* ------------------------------------------------------------------ */

function Lights({ lampOn, screenOn }: { lampOn: boolean; screenOn: boolean }) {
  return (
    <>
      <hemisphereLight args={["#9fb8ff", "#3a2a1e", lampOn ? 0.55 : 0.32]} />
      <ambientLight intensity={lampOn ? 0.25 : 0.12} color="#ffe2c4" />
      {/* dusk key light from the open front-right */}
      <directionalLight
        position={[8, 11, 7]}
        intensity={lampOn ? 1.1 : 0.55}
        color="#ffd9b8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.0005}
      />
      {/* desk lamp */}
      <pointLight
        position={[-0.95, 3.25, -3.95]}
        intensity={lampOn ? 14 : 0}
        distance={9}
        decay={1.8}
        color="#ffbf73"
      />
      {/* monitor glow */}
      <pointLight
        position={[0.5, 3.35, -3.0]}
        intensity={screenOn ? 4 : 0}
        distance={5}
        decay={2}
        color="#7fb4ff"
      />
      {/* dusk spill through the window */}
      <pointLight position={[-2.6, 3.7, -4.3]} intensity={5} distance={6} decay={2} color="#ff9a6a" />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

type BoxProps = {
  p: [number, number, number];
  s: [number, number, number];
  c: string;
  r?: [number, number, number];
  edges?: boolean;
  emissive?: string;
  ei?: number;
  map?: THREE.Texture;
  rough?: number;
  metal?: number;
  shadow?: boolean;
};

function Box({ p, s, c, r, edges = true, emissive, ei = 1, map, rough = 0.85, metal = 0.02, shadow = true }: BoxProps) {
  return (
    <mesh position={p} rotation={r} castShadow={shadow} receiveShadow>
      <boxGeometry args={s} />
      <meshStandardMaterial
        color={map ? "#ffffff" : c}
        map={map}
        roughness={rough}
        metalness={metal}
        flatShading
        emissive={emissive ?? "#000000"}
        emissiveIntensity={emissive ? ei : 0}
        emissiveMap={emissive && map ? map : undefined}
      />
      {edges && <Edges threshold={15} color="#0b0d10" />}
    </mesh>
  );
}

/** Draw into a small canvas and use it as a pixel-art texture. */
function useCanvasTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  return useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const g = cv.getContext("2d");
    if (g) draw(g);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.magFilter = THREE.NearestFilter;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    return t;
    // the drawing is static
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [w, h]);
}

/* ------------------------------------------------------------------ */
/* The room                                                            */
/* ------------------------------------------------------------------ */

function Room(props: SceneProps) {
  return (
    <group>
      <Shell />
      <WindowPane />
      <Desk />
      <Monitor {...props} />
      <DeskClutter />
      <Lamp on={props.lampOn} onToggle={props.onLampToggle} />
      <Tower />
      <Chair />
      <Bed />
      <Nightstand />
      <Shelf />
      <WallDecor />
      <Plant />
    </group>
  );
}

function Shell() {
  const planks = Array.from({ length: 10 }, (_, i) => i);
  return (
    <group>
      {/* wooden floor, plank by plank */}
      {planks.map((i) => (
        <Box
          key={i}
          p={[-4.5 + i, -0.1, 0]}
          s={[1, 0.2, 10]}
          c={i % 2 ? "#7a4f33" : "#86593a"}
          edges={false}
          shadow={false}
        />
      ))}
      {/* walls */}
      <Box p={[0, 3, -5.1]} s={[10.4, 6.2, 0.2]} c="#3f5a72" edges={false} shadow={false} />
      <Box p={[-5.1, 3, 0]} s={[0.2, 6.2, 10]} c="#46627b" edges={false} shadow={false} />
      {/* baseboards */}
      <Box p={[0, 0.17, -4.96]} s={[10, 0.34, 0.08]} c="#d9d2c3" edges={false} />
      <Box p={[-4.96, 0.17, 0]} s={[0.08, 0.34, 10]} c="#d9d2c3" edges={false} />
      {/* rug */}
      <Box p={[0.3, 0.02, 0.4]} s={[4.6, 0.04, 3.2]} c="#6d2f45" edges={false} />
      <Box p={[0.3, 0.03, 0.4]} s={[4.0, 0.04, 2.6]} c="#8a3e58" edges={false} />
      <Box p={[0.3, 0.04, 0.4]} s={[3.0, 0.04, 1.6]} c="#c9a24a" edges={false} />
      <Box p={[0.3, 0.05, 0.4]} s={[2.8, 0.04, 1.4]} c="#8a3e58" edges={false} />
    </group>
  );
}

function WindowPane() {
  const sky = useCanvasTexture(64, 52, (g) => {
    const grd = g.createLinearGradient(0, 0, 0, 52);
    grd.addColorStop(0, "#28306b");
    grd.addColorStop(0.45, "#a3528a");
    grd.addColorStop(0.75, "#ff8c5a");
    grd.addColorStop(1, "#ffc56b");
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 52);
    // stars
    g.fillStyle = "#fff";
    [[6, 4], [20, 9], [40, 3], [55, 11], [30, 14], [12, 16]].forEach(([x, y]) => g.fillRect(x, y, 1, 1));
    // pixel sun
    g.fillStyle = "#ffe9a8";
    g.fillRect(40, 34, 10, 8);
    g.fillRect(41, 33, 8, 10);
    // city silhouette
    g.fillStyle = "#1c1630";
    [[0, 40, 8, 12], [8, 36, 6, 16], [14, 42, 9, 10], [23, 32, 5, 20], [28, 39, 10, 13], [38, 44, 7, 8], [45, 37, 8, 15], [53, 41, 11, 11]].forEach(
      ([x, y, w, h]) => g.fillRect(x, y, w, h),
    );
    g.fillStyle = "#ffd76b";
    [[10, 39], [25, 35], [25, 39], [48, 40], [31, 42], [56, 44]].forEach(([x, y]) => g.fillRect(x, y, 1, 1));
  });
  const x = -2.65;
  const y = 3.75;
  return (
    <group>
      <Box p={[x, y, -4.99]} s={[2.1, 1.7, 0.02]} c="#fff" map={sky} emissive="#ffffff" ei={0.9} edges={false} shadow={false} />
      {/* frame */}
      <Box p={[x, y + 0.9, -4.93]} s={[2.3, 0.12, 0.16]} c="#efe9dc" />
      <Box p={[x, y - 0.9, -4.88]} s={[2.5, 0.12, 0.3]} c="#efe9dc" />
      <Box p={[x - 1.1, y, -4.93]} s={[0.12, 1.9, 0.16]} c="#efe9dc" />
      <Box p={[x + 1.1, y, -4.93]} s={[0.12, 1.9, 0.16]} c="#efe9dc" />
      <Box p={[x, y, -4.95]} s={[0.07, 1.7, 0.08]} c="#efe9dc" />
      <Box p={[x, y, -4.95]} s={[2.1, 0.07, 0.08]} c="#efe9dc" />
      {/* curtains + rod */}
      <Box p={[x, y + 1.15, -4.8]} s={[3.2, 0.06, 0.06]} c="#5a4636" metal={0.4} rough={0.5} />
      <Box p={[x - 1.4, y - 0.15, -4.82]} s={[0.45, 2.5, 0.12]} c="#8b2f3a" />
      <Box p={[x + 1.4, y - 0.15, -4.82]} s={[0.45, 2.5, 0.12]} c="#8b2f3a" />
    </group>
  );
}

function Desk() {
  const top = 2.45;
  return (
    <group>
      <Box p={[0.5, top, -4.05]} s={[4.3, 0.14, 1.8]} c="#a87449" />
      {/* drawer unit (left) */}
      <Box p={[-1.0, top / 2 - 0.04, -4.05]} s={[1.2, top - 0.08, 1.7]} c="#94653f" />
      {[0.55, 1.25, 1.95].map((y) => (
        <group key={y}>
          <Box p={[-1.0, y, -3.19]} s={[1.05, 0.58, 0.04]} c="#a87449" />
          <Box p={[-1.0, y + 0.05, -3.15]} s={[0.3, 0.06, 0.05]} c="#d8cdb8" metal={0.5} rough={0.4} />
        </group>
      ))}
      {/* right panel leg */}
      <Box p={[2.55, top / 2 - 0.04, -4.05]} s={[0.12, top - 0.08, 1.7]} c="#94653f" />
      {/* modesty panel */}
      <Box p={[0.8, 1.6, -4.85]} s={[3.4, 1.4, 0.06]} c="#8a5c39" edges={false} />
    </group>
  );
}

function Monitor({ focused, interactive, screenOn, onMonitorClick, screen }: SceneProps) {
  const [hover, setHover] = useState(false);
  const c = SCREEN_CENTER;
  const bodyZ = -4.3;
  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (!focused) onMonitorClick();
  };
  return (
    <group
      onClick={click}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
      }}
      onPointerOut={() => setHover(false)}
    >
      {/* stand */}
      <Box p={[c.x, 2.57, bodyZ]} s={[0.8, 0.1, 0.7]} c="#bdb9ad" />
      {/* CRT body: bezel block + tapered back */}
      <Box p={[c.x, 3.27, bodyZ]} s={[1.5, 1.3, 1.1]} c="#d4d0c4" />
      <Box p={[c.x, 3.22, bodyZ - 0.75]} s={[1.12, 0.98, 0.45]} c="#c7c3b6" />
      {/* vents */}
      <Box p={[c.x, 3.92, bodyZ - 0.2]} s={[0.9, 0.02, 0.5]} c="#9d998e" edges={false} />
      {/* power button + LED */}
      <Box p={[c.x + 0.55, 2.72, -3.74]} s={[0.1, 0.06, 0.03]} c="#bdb9ad" />
      <Box
        p={[c.x + 0.4, 2.72, -3.74]}
        s={[0.04, 0.04, 0.03]}
        c={screenOn ? "#3dff6a" : "#ff9a2e"}
        emissive={screenOn ? "#3dff6a" : "#ff9a2e"}
        ei={2}
        edges={false}
      />
      {/* screen (click target behind the DOM desktop) */}
      <mesh position={[c.x, c.y, c.z - 0.005]}>
        <planeGeometry args={[SCREEN_SIZE.w + 0.02, SCREEN_SIZE.h + 0.02]} />
        <meshBasicMaterial color={hover && !focused ? "#1b2a44" : "#05070a"} />
      </mesh>
      <Html
        transform
        position={[c.x, c.y, c.z]}
        scale={HTML_SCALE}
        zIndexRange={[20, 0]}
        pointerEvents={interactive ? "auto" : "none"}
        style={{ width: SCREEN_W, height: 768 }}
      >
        {screen}
      </Html>
    </group>
  );
}

function DeskClutter() {
  const y = 2.52;
  return (
    <group>
      {/* keyboard */}
      <Box p={[0.5, y + 0.04, -3.3]} s={[1.3, 0.08, 0.42]} c="#d8d4c9" />
      {[-0.12, 0, 0.12].map((dz) => (
        <Box key={dz} p={[0.5, y + 0.09, -3.3 + dz]} s={[1.18, 0.02, 0.08]} c="#b9b4a7" edges={false} />
      ))}
      {/* mouse + pad */}
      <Box p={[1.6, y + 0.005, -3.3]} s={[0.6, 0.01, 0.5]} c="#24467f" edges={false} />
      <Box p={[1.6, y + 0.05, -3.28]} s={[0.15, 0.07, 0.24]} c="#dcd8cd" />
      {/* speakers */}
      {[-0.55, 1.6].map((x) => (
        <group key={x}>
          <Box p={[x, y + 0.32, -4.35]} s={[0.36, 0.64, 0.36]} c="#2a2a2e" />
          <Box p={[x, y + 0.42, -4.16]} s={[0.22, 0.22, 0.02]} c="#121214" edges={false} />
          <Box p={[x, y + 0.15, -4.16]} s={[0.12, 0.12, 0.02]} c="#121214" edges={false} />
        </group>
      ))}
      {/* mug */}
      <Box p={[2.15, y + 0.12, -3.55]} s={[0.2, 0.24, 0.2]} c="#c0392b" />
      <Box p={[2.27, y + 0.13, -3.55]} s={[0.05, 0.12, 0.06]} c="#c0392b" edges={false} />
      {/* CD stack + spindle */}
      <Box p={[2.15, y + 0.06, -4.45]} s={[0.42, 0.12, 0.42]} c="#cfd6dd" metal={0.6} rough={0.3} />
      <Box p={[2.15, y + 0.2, -4.45]} s={[0.04, 0.2, 0.04]} c="#333" edges={false} />
      {/* sticky notes on the monitor bezel */}
      <Box p={[-0.17, 3.85, -3.74]} s={[0.16, 0.16, 0.01]} c="#ffe066" edges={false} />
      <Box p={[1.18, 3.0, -3.74]} s={[0.14, 0.14, 0.01]} c="#7ee0ff" edges={false} />
    </group>
  );
}

function Lamp({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
    >
      <Box p={[-1.2, 2.55, -4.45]} s={[0.42, 0.06, 0.42]} c="#2e5e4e" metal={0.3} rough={0.5} />
      <Box p={[-1.2, 2.95, -4.5]} s={[0.06, 0.8, 0.06]} c="#2e5e4e" r={[0.25, 0, 0]} metal={0.3} rough={0.5} />
      <Box p={[-1.1, 3.38, -4.3]} s={[0.06, 0.6, 0.06]} c="#2e5e4e" r={[-0.9, 0, -0.3]} metal={0.3} rough={0.5} />
      <Box p={[-0.98, 3.42, -4.0]} s={[0.36, 0.26, 0.36]} c="#3a7a64" r={[0.6, 0, 0.2]} metal={0.3} rough={0.5} />
      <Box
        p={[-0.95, 3.3, -3.92]}
        s={[0.16, 0.06, 0.16]}
        c={on ? "#fff3c4" : "#888"}
        emissive={on ? "#ffd27a" : undefined}
        ei={3}
        edges={false}
        shadow={false}
      />
    </group>
  );
}

function Tower() {
  return (
    <group>
      <Box p={[1.85, 0.82, -4.05]} s={[0.62, 1.64, 1.4]} c="#d4d0c4" />
      <Box p={[1.85, 1.42, -3.34]} s={[0.5, 0.14, 0.02]} c="#a8a498" edges={false} />
      <Box p={[1.85, 1.22, -3.34]} s={[0.5, 0.14, 0.02]} c="#a8a498" edges={false} />
      <Box p={[1.85, 0.95, -3.34]} s={[0.36, 0.05, 0.02]} c="#555" edges={false} />
      <Box p={[1.95, 0.6, -3.34]} s={[0.05, 0.05, 0.02]} c="#4da3ff" emissive="#4da3ff" ei={2.5} edges={false} />
    </group>
  );
}

function Chair() {
  return (
    <group position={[2.9, 0, -2.3]} rotation={[0, -0.7, 0]}>
      <Box p={[0, 0.12, 0]} s={[1.1, 0.08, 0.14]} c="#222" />
      <Box p={[0, 0.12, 0]} s={[0.14, 0.08, 1.1]} c="#222" />
      <Box p={[0, 0.75, 0]} s={[0.12, 1.2, 0.12]} c="#444" metal={0.6} rough={0.4} />
      <Box p={[0, 1.38, 0]} s={[1.05, 0.16, 1.05]} c="#2a2c34" />
      <Box p={[0, 2.15, 0.5]} s={[1.0, 1.3, 0.14]} c="#2a2c34" />
      <Box p={[0, 1.7, 0.5]} s={[0.12, 0.5, 0.1]} c="#444" edges={false} />
    </group>
  );
}

function Bed() {
  return (
    <group>
      <Box p={[-3.5, 0.4, 1.1]} s={[2.8, 0.8, 4.6]} c="#7a5235" />
      <Box p={[-3.5, 1.4, -1.25]} s={[2.8, 2.0, 0.18]} c="#7a5235" />
      <Box p={[-3.5, 0.98, 1.15]} s={[2.6, 0.36, 4.4]} c="#ece7dc" />
      <Box p={[-3.5, 1.22, 1.75]} s={[2.7, 0.14, 3.2]} c="#2d64b0" />
      <Box p={[-3.5, 1.23, 0.6]} s={[2.72, 0.15, 0.2]} c="#f2f2f2" />
      <Box p={[-3.5, 1.24, 2.6]} s={[2.72, 0.15, 0.18]} c="#1f4c8c" edges={false} />
      <Box p={[-3.5, 1.32, -0.6]} s={[1.8, 0.24, 0.8]} c="#fafafa" />
      {/* backpack on the floor */}
      <Box p={[-1.6, 0.4, 3.0]} s={[0.6, 0.8, 0.4]} c="#304a2e" r={[0, 0.4, 0]} />
      <Box p={[-1.6, 0.3, 3.15]} s={[0.4, 0.3, 0.2]} c="#3c5d39" r={[0, 0.4, 0]} edges={false} />
    </group>
  );
}

function Nightstand() {
  const digits = useCanvasTexture(32, 12, (g) => {
    g.fillStyle = "#120404";
    g.fillRect(0, 0, 32, 12);
    g.fillStyle = "#ff3b2f";
    g.font = "bold 10px monospace";
    g.textBaseline = "middle";
    g.fillText("2:10", 3, 6.5);
  });
  return (
    <group>
      <Box p={[-4.3, 0.6, -2.2]} s={[1.1, 1.2, 1.0]} c="#94653f" />
      <Box p={[-4.3, 0.75, -1.69]} s={[0.95, 0.45, 0.04]} c="#a87449" />
      {/* alarm clock */}
      <Box p={[-4.3, 1.36, -2.2]} s={[0.5, 0.3, 0.26]} c="#1a1a1a" />
      <Box p={[-4.3, 1.37, -2.06]} s={[0.4, 0.15, 0.01]} c="#fff" map={digits} emissive="#ffffff" ei={1.2} edges={false} />
    </group>
  );
}

function Shelf() {
  const books: [number, number, string][] = [
    [0.12, 0.62, "#c0392b"], [0.1, 0.55, "#2980b9"], [0.14, 0.66, "#27ae60"], [0.09, 0.5, "#f1c40f"],
    [0.12, 0.6, "#8e44ad"], [0.1, 0.58, "#e67e22"], [0.13, 0.64, "#34495e"],
  ];
  let z = 0.0;
  return (
    <group>
      <Box p={[-4.75, 4.2, 1.2]} s={[0.5, 0.08, 2.8]} c="#a87449" />
      {books.map(([w, h, col], i) => {
        const bz = z + w / 2;
        z += w + 0.02;
        return <Box key={i} p={[-4.78, 4.24 + h / 2, 0.0 + bz]} s={[0.36, h, w]} c={col} />;
      })}
      {/* trophy */}
      <Box p={[-4.78, 4.3, 1.85]} s={[0.3, 0.08, 0.3]} c="#6b4a2f" />
      <Box p={[-4.78, 4.48, 1.85]} s={[0.08, 0.28, 0.08]} c="#ffc83a" metal={0.8} rough={0.25} emissive="#ffc83a" ei={0.15} />
      <Box p={[-4.78, 4.72, 1.85]} s={[0.28, 0.22, 0.28]} c="#ffc83a" metal={0.8} rough={0.25} emissive="#ffc83a" ei={0.15} />
      {/* voxel cube figure */}
      <Box p={[-4.75, 4.42, 2.35]} s={[0.36, 0.36, 0.36]} c="#3fb24a" r={[0, 0.5, 0]} />
    </group>
  );
}

function WallDecor() {
  const poster = useCanvasTexture(48, 64, (g) => {
    g.fillStyle = "#101826";
    g.fillRect(0, 0, 48, 64);
    // pixel planet
    g.fillStyle = "#58e0e6";
    g.fillRect(14, 14, 20, 20);
    g.fillRect(12, 18, 24, 12);
    g.fillRect(18, 12, 12, 24);
    g.fillStyle = "#3fb24a";
    g.fillRect(16, 18, 7, 5);
    g.fillRect(26, 25, 6, 6);
    g.fillRect(20, 29, 4, 3);
    g.fillStyle = "#ffc83a";
    g.fillRect(6, 23, 36, 2);
    g.fillStyle = "#fff";
    [[5, 6], [40, 8], [8, 40], [42, 38], [24, 5]].forEach(([x, y]) => g.fillRect(x, y, 1, 1));
    g.fillStyle = "#6cdf6c";
    g.font = "bold 7px monospace";
    g.fillText("HELLO,", 4, 50);
    g.fillText("WORLD", 4, 59);
  });
  const calendar = useCanvasTexture(40, 48, (g) => {
    g.fillStyle = "#fbfaf5";
    g.fillRect(0, 0, 40, 48);
    g.fillStyle = "#c0392b";
    g.fillRect(0, 0, 40, 12);
    g.fillStyle = "#fff";
    g.font = "bold 9px monospace";
    g.fillText("2010", 9, 9);
    g.fillStyle = "#555";
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) g.fillRect(3 + c * 6, 16 + r * 6, 4, 4);
    g.fillStyle = "#c0392b";
    g.fillRect(21, 28, 4, 4);
  });
  return (
    <group>
      {/* poster above the desk */}
      <Box p={[0.5, 4.85, -4.98]} s={[1.05, 1.4, 0.03]} c="#fff" map={poster} edges={false} />
      {/* cork board + notes */}
      <Box p={[2.7, 4.2, -4.97]} s={[1.5, 1.0, 0.05]} c="#b98a55" />
      {[
        [2.25, 4.4, "#ffe066"], [2.7, 4.05, "#ff8fab"], [3.15, 4.38, "#7ee0ff"], [2.55, 4.45, "#b5f58c"],
      ].map(([x, y, col]) => (
        <Box key={`${x}-${y}`} p={[x as number, y as number, -4.93]} s={[0.26, 0.26, 0.02]} c={col as string} edges={false} />
      ))}
      {/* calendar */}
      <Box p={[4.0, 4.2, -4.98]} s={[0.6, 0.72, 0.02]} c="#fff" map={calendar} edges={false} />
      {/* poster on the left wall */}
      <Box p={[-4.98, 3.4, -3.3]} s={[0.03, 1.3, 1.0]} c="#e67e22" />
      <Box p={[-4.96, 3.55, -3.3]} s={[0.03, 0.5, 0.5]} c="#2c3e50" edges={false} />
      <Box p={[-4.96, 3.0, -3.3]} s={[0.03, 0.12, 0.7]} c="#2c3e50" edges={false} />
    </group>
  );
}

function Plant() {
  return (
    <group position={[4.2, 0, -4.2]}>
      <Box p={[0, 0.35, 0]} s={[0.7, 0.7, 0.7]} c="#b5603a" />
      <Box p={[0, 0.72, 0]} s={[0.6, 0.06, 0.6]} c="#3b2a1e" edges={false} />
      <Box p={[0, 1.2, 0]} s={[0.3, 0.9, 0.3]} c="#3fa34d" />
      <Box p={[0.25, 1.5, 0.1]} s={[0.4, 0.3, 0.3]} c="#4cbf5c" />
      <Box p={[-0.25, 1.75, -0.05]} s={[0.35, 0.3, 0.35]} c="#36923f" />
      <Box p={[0.05, 1.95, 0.2]} s={[0.3, 0.35, 0.3]} c="#4cbf5c" />
    </group>
  );
}
