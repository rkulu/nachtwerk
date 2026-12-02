import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState } from "@/lib/scrollState";

let steamTex = null;
function getTex() {
  if (!steamTex) {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d");
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,.9)");
    gr.addColorStop(0.5, "rgba(255,255,255,.28)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    steamTex = new THREE.CanvasTexture(c);
  }
  return steamTex;
}

function Plume({ position, count, size, height, spread, rise, opacity = 0.14 }) {
  const attr = useRef();
  const parts = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * spread,
        z: (Math.random() - 0.5) * spread * 0.6,
        y: Math.random() * height,
        s: rise * (0.55 + Math.random() * 0.9),
        seed: Math.random() * 100,
      })),
    [count, spread, height, rise]
  );

  useFrame(({ clock }, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const t = clock.elapsedTime;
    const damp = scrollState.reduced ? 0.25 : 1;
    const arr = attr.current ? attr.current.array : null;
    if (!arr) return;
    for (let i = 0; i < count; i++) {
      const p = parts[i];
      p.y += p.s * dt * damp;
      if (p.y > height) p.y = 0;
      const f = p.y / height;
      arr[i * 3] = p.x + Math.sin(t * 0.35 + p.seed) * (0.6 + f * 3.4);
      arr[i * 3 + 1] = p.y;
      arr[i * 3 + 2] = p.z + Math.cos(t * 0.3 + p.seed) * (0.3 + f * 1.5);
    }
    attr.current.needsUpdate = true;
  });

  return (
    <points position={position}>
      <bufferGeometry>
        <bufferAttribute ref={attr} attach="attributes-position" args={[new Float32Array(count * 3), 3]} />
      </bufferGeometry>
      <pointsMaterial
        map={getTex()}
        color="#aebbc4"
        size={size}
        sizeAttenuation
        transparent
        opacity={opacity}
        depthWrite={false}
      />
    </points>
  );
}

export default function Steam({ mobile }) {
  const q = mobile ? 0.5 : 1;
  return (
    <group>
      <Plume position={[-48, 55, -58]} count={Math.round(70 * q)} size={4.4} height={26} spread={2.4} rise={2.8} opacity={0.12} />
      <Plume position={[12, 19.6, -38]} count={Math.round(36 * q)} size={2.6} height={14} spread={1.6} rise={1.7} opacity={0.12} />
      <Plume position={[-22, 36.6, -44]} count={Math.round(26 * q)} size={2.2} height={12} spread={1.4} rise={1.4} opacity={0.12} />
      <Plume position={[58, 27, -58]} count={Math.round(60 * q)} size={6.5} height={20} spread={5} rise={2.2} opacity={0.09} />
    </group>
  );
}
