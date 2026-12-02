import React, { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Setting } from "../episodes/types";
import { kab } from "../theme";
import { potteryTexture, roofTexture, rugTexture, wallTexture } from "./patterns";

const Std = ({ color, map, rough = 0.9, flat = false }: { color?: string; map?: THREE.Texture; rough?: number; flat?: boolean }) => (
  <meshStandardMaterial color={map ? "#ffffff" : color} map={map} roughness={rough} flatShading={flat} />
);

// Tiny deterministic random numbers, so scenery is the same on every frame.
const rand = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

/* ---------------------------------------------------------------- Village */

function House({ x, z, rot = 0, w = 3, d = 2.4, h = 2 }: { x: number; z: number; rot?: number; w?: number; d?: number; h?: number }) {
  return (
    <group position={[x, 0, z]} rotation={[0, rot, 0]}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, h, d]} />
        <Std color="#e9dcc3" />
      </mesh>
      {/* Stone base */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[w + 0.04, 0.5, d + 0.04]} />
        <Std color="#9c8f7c" flat />
      </mesh>
      {/* Gable roof of clay tiles: a triangular prism */}
      <mesh position={[0, h + 0.45, 0]} rotation={[0, 0, Math.PI / 2]} scale={[1, 1, 1]} castShadow>
        <cylinderGeometry args={[0.95, 0.95, w + 0.3, 3, 1]} />
        <Std map={roofTexture()} />
      </mesh>
      <mesh position={[0.4, 0.8, d / 2 + 0.01]}>
        <boxGeometry args={[0.7, 1.6, 0.05]} />
        <Std color="#5c86a8" />
      </mesh>
      <mesh position={[-0.8, 1.3, d / 2 + 0.01]}>
        <boxGeometry args={[0.4, 0.4, 0.05]} />
        <Std color="#3b2a1e" />
      </mesh>
    </group>
  );
}

function OliveTree({ x, z, s = 1, seed = 1 }: { x: number; z: number; s?: number; seed?: number }) {
  return (
    <group position={[x, 0, z]} scale={s}>
      <mesh position={[0, 0.7, 0]} rotation={[0, 0, (rand(seed) - 0.5) * 0.3]} castShadow>
        <cylinderGeometry args={[0.1, 0.2, 1.4, 7]} />
        <Std color="#6e5640" flat />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh
          key={i}
          position={[(rand(seed + i) - 0.5) * 1.2, 1.5 + rand(seed * 3 + i) * 0.6, (rand(seed * 7 + i) - 0.5) * 1.0]}
          scale={0.5 + rand(seed + i * 5) * 0.3}
          castShadow
        >
          <icosahedronGeometry args={[1, 1]} />
          <Std color={i % 2 ? "#6f7f45" : "#5d6e3a"} flat />
        </mesh>
      ))}
    </group>
  );
}

/** Prickly pear (akermus), found all around Kabyle villages. */
function PricklyPear({ x, z, seed = 1 }: { x: number; z: number; seed?: number }) {
  const pads = [
    [0, 0.35, 0, 0], [0.25, 0.75, 0, 0.5], [-0.25, 0.8, 0.05, -0.5], [0.1, 1.15, 0, 0.2], [0.45, 1.1, 0, 0.9],
  ];
  return (
    <group position={[x, 0, z]} rotation={[0, rand(seed) * 3, 0]}>
      {pads.map(([px, py, pz, r], i) => (
        <group key={i}>
          <mesh position={[px, py, pz]} rotation={[0, 0, r]} scale={[0.22, 0.3, 0.06]} castShadow>
            <sphereGeometry args={[1, 12, 10]} />
            <Std color="#4f8a43" />
          </mesh>
          {i > 2 && (
            <mesh position={[px + 0.05, py + 0.3, pz]}>
              <sphereGeometry args={[0.05, 8, 8]} />
              <Std color="#e0533a" />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}

function Mountains() {
  // The Djurdjura range, with snow on the peaks.
  const peaks = useMemo(
    () => Array.from({ length: 9 }, (_, i) => ({ x: -60 + i * 15 + rand(i) * 6, h: 14 + rand(i + 9) * 12, r: 10 + rand(i + 3) * 5 })),
    [],
  );
  return (
    <group position={[0, -1, -55]}>
      {peaks.map((p, i) => (
        <group key={i} position={[p.x, 0, rand(i + 20) * 8]}>
          <mesh position={[0, p.h / 2, 0]}>
            <coneGeometry args={[p.r, p.h, 6]} />
            <Std color="#7d8aa0" flat />
          </mesh>
          <mesh position={[0, p.h * 0.84, 0]}>
            <coneGeometry args={[p.r * 0.32, p.h * 0.32, 6]} />
            <Std color="#f7f9fc" flat />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Village() {
  return (
    <>
      <color attach="background" args={["#9fd0f2"]} />
      <fog attach="fog" args={["#cfe6f5", 25, 90]} />
      <hemisphereLight args={["#fff4e0", "#7a6a4a", 0.9]} />
      <directionalLight position={[6, 10, 6]} intensity={2.4} color="#fff1d6" castShadow shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[80, 48]} />
        <Std color="#a7a865" />
      </mesh>
      {/* The village square (tajmaɛt), where the elders sit */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[5, 40]} />
        <Std color="#cfae7c" />
      </mesh>
      <mesh position={[-1.2, 0.25, -2.6]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.5, 0.6]} />
        <Std color="#a89d8d" flat />
      </mesh>
      {/* Hills */}
      {[[-22, -25, 9], [18, -28, 11], [0, -35, 8], [35, -20, 10], [-38, -18, 9]].map(([x, z, r], i) => (
        <mesh key={i} position={[x, -r * 0.55, z]} scale={[1.6, 1, 1]}>
          <sphereGeometry args={[r, 20, 14]} />
          <Std color={i % 2 ? "#8ea05a" : "#7f9550"} />
        </mesh>
      ))}
      <Mountains />
      <House x={-5.5} z={-4.5} rot={0.35} />
      <House x={4.8} z={-5} rot={-0.3} w={3.4} />
      <House x={0.6} z={-8.5} rot={0.05} w={2.6} h={2.4} />
      <House x={-9} z={-10} rot={0.6} />
      <House x={9.5} z={-11} rot={-0.5} />
      <OliveTree x={-3.4} z={-2.2} seed={1} />
      <OliveTree x={3.6} z={-2} s={1.15} seed={4} />
      <OliveTree x={-7.5} z={1} s={1.2} seed={8} />
      <OliveTree x={7.5} z={0.5} s={0.9} seed={11} />
      <PricklyPear x={-4.6} z={1.6} seed={2} />
      <PricklyPear x={5} z={2.4} seed={5} />
    </>
  );
}

/* ------------------------------------------------------------------ House */

function Jar({ x, z, s = 1 }: { x: number; z: number; s?: number }) {
  // Clay jar (akufi) made by spinning a profile.
  const geo = useMemo(() => {
    const pts = [
      [0, 0], [0.22, 0.02], [0.4, 0.35], [0.45, 0.7], [0.36, 1.05], [0.2, 1.2], [0.22, 1.32], [0, 1.32],
    ].map(([px, py]) => new THREE.Vector2(px, py));
    return new THREE.LatheGeometry(pts, 32);
  }, []);
  return (
    <mesh geometry={geo} position={[x, 0, z]} scale={s} castShadow>
      <meshStandardMaterial map={potteryTexture()} roughness={0.8} side={THREE.DoubleSide} />
    </mesh>
  );
}

function CouscousDish() {
  return (
    <group position={[0.05, 0.42, 0.05]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.42, 0.25, 0.12, 32]} />
        <Std map={potteryTexture()} rough={0.6} />
      </mesh>
      <mesh position={[0, 0.06, 0]} scale={[1, 0.45, 1]}>
        <sphereGeometry args={[0.36, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <Std color="#e8c56a" />
      </mesh>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const kind = i % 3;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.17, 0.2 - (i % 2) * 0.03, Math.sin(a) * 0.17]} rotation={[0, a, Math.PI / 2]}>
            {kind === 0 ? <coneGeometry args={[0.035, 0.18, 8]} /> : kind === 1 ? <cylinderGeometry args={[0.04, 0.04, 0.14, 10]} /> : <sphereGeometry args={[0.035, 8, 8]} />}
            <Std color={kind === 0 ? kab.orange : kind === 1 ? "#5f8f3a" : "#e2b46a"} />
          </mesh>
        );
      })}
    </group>
  );
}

function HouseInside() {
  return (
    <>
      <color attach="background" args={["#2b1d14"]} />
      <hemisphereLight args={["#ffe9c9", "#5a3b25", 0.8]} />
      <directionalLight position={[4, 6, 6]} intensity={1.6} color="#ffd9a3" castShadow shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} />
      <pointLight position={[0, 2.6, 0.5]} intensity={6} distance={9} color="#ffb766" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 12]} />
        <Std color="#8a5a3a" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[3.6, 2.6]} />
        <Std map={rugTexture()} />
      </mesh>
      <mesh position={[0, 2, -3]} receiveShadow>
        <boxGeometry args={[14, 4, 0.2]} />
        <Std map={wallTexture()} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 5.5, 2, 0]} rotation={[0, (s * -Math.PI) / 2, 0]} receiveShadow>
          <planeGeometry args={[12, 4]} />
          <Std map={wallTexture()} />
        </mesh>
      ))}
      {/* Window with daylight */}
      <mesh position={[2.3, 2.2, -2.88]}>
        <planeGeometry args={[1, 0.9]} />
        <meshBasicMaterial color="#bfe3ff" />
      </mesh>
      <mesh position={[2.3, 2.2, -2.87]}>
        <boxGeometry args={[0.06, 0.9, 0.02]} />
        <Std color="#3d2a1c" />
      </mesh>
      {/* Wooden beams */}
      {[-2, 0, 2].map((x) => (
        <mesh key={x} position={[x, 3.9, 0]}>
          <boxGeometry args={[0.18, 0.18, 12]} />
          <Std color="#5b3d25" />
        </mesh>
      ))}
      {/* Low round table (meida) with the couscous */}
      <group position={[0.1, 0, -0.05]}>
        <mesh position={[0, 0.33, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.6, 0.6, 0.06, 40]} />
          <Std color="#8b5a2b" rough={0.6} />
        </mesh>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[Math.cos(i * 1.57 + 0.78) * 0.45, 0.15, Math.sin(i * 1.57 + 0.78) * 0.45]}>
            <boxGeometry args={[0.06, 0.3, 0.06]} />
            <Std color="#6e4520" />
          </mesh>
        ))}
        <CouscousDish />
      </group>
      <Jar x={-3.6} z={-2.4} s={1.1} />
      <Jar x={-2.9} z={-2.5} s={0.8} />
      <Jar x={4} z={-2.3} s={1.2} />
    </>
  );
}

/* ----------------------------------------------------------------- Camera */

export function CameraRig({ position, target, fov }: { position: THREE.Vector3Tuple; target: THREE.Vector3Tuple; fov: number }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  // Set during render so the frame is drawn with this camera (no frame lag).
  camera.position.set(...position);
  if (camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(...target);
  return null;
}

export const World: React.FC<{ setting: Setting; children?: React.ReactNode }> = ({ setting, children }) => (
  <>
    {setting === "village" ? <Village /> : <HouseInside />}
    {children}
  </>
);
