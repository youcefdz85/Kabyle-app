import React, { useMemo } from "react";
import * as THREE from "three";
import type { Action, Look } from "../episodes/types";
import { kab } from "../theme";
import { dressTexture, foutaTexture, scarfTexture } from "./patterns";

// Cartoon characters built from simple shapes, so they need no 3D model files.
// Everything moves from the frame number, which keeps rendering deterministic.

export type CharacterProps = {
  look: Look;
  position: [number, number, number];
  /** Body rotation around the vertical axis (radians, 0 = facing the camera). */
  facing: number;
  /** Extra head turn (radians). */
  headTurn?: number;
  frame: number;
  /** 0-1: how open the mouth is. */
  mouth: number;
  action?: Action;
  /** Frames since the action started, and frames until the line ends. */
  actionFrame?: number;
  actionLeft?: number;
  seed?: number;
};

const SKIN: Record<Look, string> = { setti: "#c98d62", jeddi: "#b67c55", mokrane: "#d29b70", yemma: "#d8a079" };

const Mat = ({ color, map, rough = 0.85 }: { color?: string; map?: THREE.Texture; rough?: number }) => (
  <meshStandardMaterial color={map ? "#ffffff" : color} map={map} roughness={rough} />
);

function Arm({ side, rz, rx, sleeve, skin, length = 0.5 }: { side: 1 | -1; rz: number; rx: number; sleeve: React.ReactNode; skin: string; length?: number }) {
  return (
    <group position={[side * 0.27, 1.0, 0]} rotation={[rx, 0, side * rz]}>
      <mesh position={[0, -length / 2, 0]} castShadow>
        <cylinderGeometry args={[0.065, 0.075, length, 10]} />
        {sleeve}
      </mesh>
      <mesh position={[0, -length - 0.04, 0]} castShadow>
        <sphereGeometry args={[0.07, 12, 12]} />
        <Mat color={skin} />
      </mesh>
    </group>
  );
}

function Face({ frame, mouth, look, seed }: { frame: number; mouth: number; look: Look; seed: number }) {
  // Blink for 4 frames every ~3.5 s, offset per character.
  const blink = (frame + seed * 37) % 105 < 4 ? 0.12 : 1;
  const old = look === "jeddi" || look === "setti";
  return (
    <group>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.1, 0.05, 0.24]} scale={[1, blink, 1]}>
          <mesh>
            <sphereGeometry args={[0.055, 14, 14]} />
            <Mat color="#ffffff" rough={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.04]}>
            <sphereGeometry args={[0.028, 12, 12]} />
            <Mat color="#2a1a10" rough={0.2} />
          </mesh>
        </group>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={`b${s}`} position={[s * 0.1, 0.14 + mouth * 0.015, 0.25]} rotation={[0, 0, s * -0.12]}>
          <boxGeometry args={[0.1, 0.022, 0.02]} />
          <Mat color={look === "jeddi" ? "#e9e4da" : "#3a2316"} />
        </mesh>
      ))}
      <mesh position={[0, -0.02, 0.29]} scale={[1, 1.1, 1]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <Mat color={SKIN[look]} />
      </mesh>
      <mesh position={[0, -0.12, 0.255]} scale={[0.07, 0.018 + mouth * 0.055, 0.03]}>
        <sphereGeometry args={[1, 14, 10]} />
        <Mat color="#5a1a14" rough={0.5} />
      </mesh>
      {old && (
        <mesh position={[0, 0.1, 0.268]} scale={[1, 0.3, 1]}>
          <torusGeometry args={[0.16, 0.004, 4, 20, Math.PI]} />
          <Mat color="#8a5a3c" />
        </mesh>
      )}
    </group>
  );
}

export const Character: React.FC<CharacterProps> = ({
  look, position, facing, headTurn = 0, frame, mouth, action, actionFrame = 0, actionLeft = 999, seed = 0,
}) => {
  const skin = SKIN[look];
  const tex = useMemo(() => {
    if (look === "setti") return dressTexture(kab.yellow, kab.red, kab.green);
    if (look === "yemma") return dressTexture(kab.green, kab.yellow, kab.red);
    return undefined;
  }, [look]);

  // Fade an action in over 6 frames and out over the last 8 frames of the line.
  const env = action ? Math.min(1, actionFrame / 6, Math.max(0, actionLeft / 8)) : 0;
  const t = actionFrame / 30;
  const breathe = Math.sin((frame + seed * 20) / 22) * 0.012;
  let bodyY = 0, bodyTilt = 0, bodyShake = 0, headX = mouth * 0.06, headZ = 0;
  let rArm = { rz: 0.12, rx: 0 }, lArm = { rz: 0.12, rx: 0 };
  switch (action) {
    case "wave":
      rArm = { rz: 0.12 + env * (2.5 + Math.sin(t * 14) * 0.35), rx: 0 };
      break;
    case "laugh":
      bodyShake = Math.sin(t * 40) * 0.04 * env;
      headX = -0.35 * env + Math.sin(t * 40) * 0.05 * env;
      rArm = { rz: 0.12 + 0.3 * env, rx: -0.9 * env };
      lArm = { rz: 0.12 + 0.3 * env, rx: -0.9 * env };
      break;
    case "shrug":
      rArm = { rz: 0.12 + 0.9 * env, rx: -0.6 * env };
      lArm = { rz: 0.12 + 0.9 * env, rx: -0.6 * env };
      headZ = 0.25 * env;
      bodyY = 0.04 * env;
      break;
    case "point":
      rArm = { rz: 0.12 + 0.2 * env, rx: -1.5 * env };
      bodyTilt = 0.06 * env;
      break;
    case "nod":
      headX = Math.sin(t * 9) * 0.2 * env;
      break;
    case "jump":
      bodyY = Math.abs(Math.sin(t * 7)) * 0.35 * (t < 0.9 ? 1 : 0) * env;
      rArm = { rz: 0.12 + 2.4 * env, rx: 0 };
      lArm = { rz: 0.12 + 2.4 * env, rx: 0 };
      break;
    case "eat":
      rArm = { rz: 0.2 * env, rx: -(1.8 + Math.sin(t * 8) * 0.5) * env };
      lArm = { rz: 0.2, rx: -0.8 * env };
      break;
  }

  const dress = look === "setti" || look === "yemma";
  const sleeve = look === "mokrane" ? <Mat color="#2f6db5" /> : look === "jeddi" ? <Mat color="#efe6d2" /> : <Mat map={tex} />;

  return (
    <group position={[position[0], position[1] + bodyY, position[2]]} rotation={[bodyTilt, facing + bodyShake, 0]}>
      {/* Lower body */}
      {dress && (
        <>
          <mesh position={[0, 0.47, 0]} scale={[1, 1 + breathe, 1]} castShadow>
            <cylinderGeometry args={[0.24, 0.44, 0.94, 24, 1, true]} />
            <meshStandardMaterial map={tex} roughness={0.85} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.58, 0]} castShadow>
            <cylinderGeometry args={[0.31, 0.37, 0.26, 24]} />
            <Mat map={foutaTexture()} />
          </mesh>
          <mesh position={[0, 0.725, 0]}>
            <torusGeometry args={[0.305, 0.03, 8, 24]} />
            <Mat color={kab.red} />
          </mesh>
        </>
      )}
      {look === "jeddi" && (
        <>
          <mesh position={[0, 0.5, 0]} castShadow>
            <cylinderGeometry args={[0.25, 0.48, 1.0, 24]} />
            <Mat color="#efe6d2" />
          </mesh>
          {/* Burnous hood hanging on the back */}
          <mesh position={[0, 1.02, -0.2]} rotation={[0.3, 0, 0]} castShadow>
            <coneGeometry args={[0.2, 0.36, 16]} />
            <Mat color="#e6dbc2" />
          </mesh>
          {/* Cane */}
          <mesh position={[-0.38, 0.5, 0.15]} rotation={[0, 0, 0.08]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 1.0, 8]} />
            <Mat color="#6b4423" />
          </mesh>
        </>
      )}
      {look === "mokrane" && (
        <>
          {[-1, 1].map((s) => (
            <group key={s}>
              <mesh position={[s * 0.11, 0.3, 0]} castShadow>
                <cylinderGeometry args={[0.09, 0.08, 0.6, 12]} />
                <Mat color="#33476b" />
              </mesh>
              <mesh position={[s * 0.11, 0.04, 0.05]} castShadow>
                <boxGeometry args={[0.16, 0.08, 0.28]} />
                <Mat color="#f5f5f5" />
              </mesh>
            </group>
          ))}
          <mesh position={[0, 0.83, 0]} scale={[1, 1 + breathe, 1]} castShadow>
            <cylinderGeometry args={[0.25, 0.27, 0.56, 20]} />
            <Mat color="#2f6db5" />
          </mesh>
          <mesh position={[0, 0.8, 0.255]}>
            <boxGeometry args={[0.22, 0.12, 0.02]} />
            <Mat color="#265a96" />
          </mesh>
        </>
      )}
      {dress && (
        <mesh position={[0, 0.92, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
          {/* Silver brooch (tabzimt) */}
          <cylinderGeometry args={[0.07, 0.07, 0.02, 20]} />
          <meshStandardMaterial color={kab.silver} metalness={0.9} roughness={0.25} />
        </mesh>
      )}

      <Arm side={1} rz={rArm.rz} rx={rArm.rx} sleeve={sleeve} skin={skin} />
      <Arm side={-1} rz={lArm.rz} rx={lArm.rx} sleeve={sleeve} skin={skin} />

      {/* Head */}
      <group position={[0, 1.3, 0]} rotation={[headX, headTurn, headZ]}>
        <mesh castShadow>
          <sphereGeometry args={[0.3, 32, 32]} />
          <Mat color={skin} rough={0.7} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.29, 0, 0]} scale={[0.5, 1, 1]}>
            <sphereGeometry args={[0.07, 10, 10]} />
            <Mat color={skin} />
          </mesh>
        ))}
        <Face frame={frame} mouth={mouth} look={look} seed={seed} />
        {dress && (
          <>
            {/* Headscarf (amendil) */}
            {/* Top of the scarf, above the eyebrows */}
            <mesh position={[0, 0.03, 0]} scale={[1.08, 1.05, 1.08]}>
              <sphereGeometry args={[0.3, 32, 12, 0, Math.PI * 2, 0, Math.PI * 0.3]} />
              <meshStandardMaterial map={scarfTexture()} roughness={0.9} side={THREE.DoubleSide} />
            </mesh>
            {/* Sides and back, open at the front for the face */}
            <mesh position={[0, 0.03, -0.01]} scale={[1.1, 1.06, 1.1]}>
              <sphereGeometry args={[0.3, 32, 16, Math.PI * 0.95, Math.PI * 1.1, 0, Math.PI * 0.62]} />
              <meshStandardMaterial map={scarfTexture()} roughness={0.9} side={THREE.DoubleSide} />
            </mesh>
            <mesh position={[0.24, 0.12, -0.18]}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <Mat color={kab.red} />
            </mesh>
            <mesh position={[0, 0.2, 0.25]} rotation={[0.5, 0, 0]}>
              <torusGeometry args={[0.035, 0.012, 8, 16]} />
              <meshStandardMaterial color={kab.silver} metalness={0.9} roughness={0.25} />
            </mesh>
          </>
        )}
        {look === "jeddi" && (
          <>
            {/* White mustache, red chechia wrapped in a white turban */}
            <mesh position={[0, -0.075, 0.27]} rotation={[0, 0, Math.PI / 2]} scale={[0.5, 1, 0.6]}>
              <capsuleGeometry args={[0.04, 0.12, 6, 10]} />
              <Mat color="#f2efe8" />
            </mesh>
            <mesh position={[0, 0.25, 0]}>
              <cylinderGeometry args={[0.2, 0.25, 0.18, 24]} />
              <Mat color="#b5162a" />
            </mesh>
            <mesh position={[0, 0.19, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.255, 0.06, 10, 28]} />
              <Mat color="#f4efe4" />
            </mesh>
          </>
        )}
        {look === "mokrane" && (
          <>
            <mesh position={[0, 0.12, 0]} scale={[1.04, 0.85, 1.04]}>
              <sphereGeometry args={[0.3, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.45]} />
              <Mat color="#1d1d1d" />
            </mesh>
            {/* Cap worn backwards */}
            <mesh position={[0, 0.2, -0.02]} scale={[1.05, 0.7, 1.05]}>
              <sphereGeometry args={[0.29, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
              <Mat color={kab.red} />
            </mesh>
            <mesh position={[0, 0.2, -0.33]} rotation={[-0.15, 0, 0]}>
              <boxGeometry args={[0.3, 0.02, 0.2]} />
              <Mat color={kab.red} />
            </mesh>
          </>
        )}
      </group>
    </group>
  );
};
