import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState } from "@/lib/scrollState";
import {
  grungeTexture,
  metalPanelTexture,
  corrugatedTexture,
  hazardStripesTexture,
  bandTexture,
} from "@/lib/industrialTextures";

const std = (c, r, m, map) => {
  const mat = new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  if (map) mat.map = map;
  return mat;
};
const emis = (c, i) =>
  new THREE.MeshStandardMaterial({ color: "#05070a", emissive: c, emissiveIntensity: i, roughness: 0.6, metalness: 0 });

const texConcrete = grungeTexture({ base: "#707a83", fleck: "#57616a", streak: "#4a545c", rx: 2, ry: 2 });
const texConcreteLight = grungeTexture({ base: "#838d96", fleck: "#68727b", streak: "#5a646d", rx: 1, ry: 2 });
const texPanel = metalPanelTexture({ base: "#41505c", seam: "#252f37", rivet: "#66788a", rx: 4, ry: 3 });
const texCorr = corrugatedTexture({ base: "#46545f", rib: "#313c45", hi: "#5c6f7d", rx: 10, ry: 1 });
const texCorrWarm = corrugatedTexture({ base: "#565048", rib: "#3b3630", hi: "#6e665b", rx: 8, ry: 1 });
const texHazard = hazardStripesTexture({ rx: 3, ry: 1 });
const texBands = bandTexture({ bands: 6, rx: 2, ry: 1 });

const MAT = {
  steel: std("#5d707d", 0.55, 0.65),
  steelDark: std("#3c4954", 0.7, 0.5),
  panelWall: std("#ffffff", 0.6, 0.55, texPanel),
  corrWall: std("#ffffff", 0.65, 0.5, texCorr),
  corrWarm: std("#ffffff", 0.65, 0.45, texCorrWarm),
  concrete: std("#ffffff", 0.95, 0.02, texConcrete),
  concreteLight: std("#ffffff", 0.95, 0.02, texConcreteLight),
  chimney: std("#ffffff", 0.9, 0.05, texBands),
  ground: std("#161e26", 1, 0),
  road: std("#11161c", 1, 0),
  apron: std("#1b232c", 1, 0),
  pipe: std("#8c9aa6", 0.45, 0.85),
  pipeRed: std("#8f4436", 0.6, 0.5),
  pipeYellow: std("#b08d3f", 0.6, 0.4),
  pipeTeal: std("#457a80", 0.6, 0.5),
  tank: std("#66788a", 0.6, 0.45),
  safety: std("#b08d3f", 0.8, 0.2),
  hazard: std("#ffffff", 0.8, 0.1, texHazard),
  mountain: std("#141d28", 1, 0),
  insulator: std("#9a4f3e", 0.5, 0.1),
  transformer: std("#4c5a52", 0.7, 0.5),
  winAmber: emis("#f2b66d", 3.2),
  winSodium: emis("#d98c43", 3.0),
  winCyan: emis("#55c8d5", 3.0),
  winDark: std("#0d1216", 0.9, 0.2),
};

const B = ({ p, s, m, r = [0, 0, 0] }) => (
  <mesh position={p} rotation={r} material={m}>
    <boxGeometry args={s} />
  </mesh>
);
const C = ({ p, a, m, r = [0, 0, 0] }) => (
  <mesh position={p} rotation={r} material={m}>
    <cylinderGeometry args={a} />
  </mesh>
);

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let glowTex = null;
function getGlowTex() {
  if (!glowTex) {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d");
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,1)");
    gr.addColorStop(0.4, "rgba(255,255,255,.35)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    glowTex = new THREE.CanvasTexture(c);
  }
  return glowTex;
}

const Glow = ({ position, color, size, opacity = 0.5 }) => (
  <sprite position={position} scale={[size, size, 1]}>
    <spriteMaterial map={getGlowTex()} color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} />
  </sprite>
);

const GlowDisc = ({ position, color, size, opacity = 0.06 }) => (
  <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
    <circleGeometry args={[size, 24]} />
    <meshBasicMaterial color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} />
  </mesh>
);

// Grid of lit + dark windows as instanced planes on a wall face
function WindowGrid({ position, rotation = [0, 0, 0], width, height, rows, cols, litRatio = 0.55, pad = 1.4, winW = 1.1, winH = 0.9, seed = 7, tone = "amber" }) {
  const litRef = useRef();
  const darkRef = useRef();
  const { litArr, darkArr } = useMemo(() => {
    const rand = mulberry32(seed);
    const lit = [], dark = [];
    const gw = (width - pad * 2) / cols;
    const gh = (height - pad * 2) / rows;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const x = -width / 2 + pad + gw * (c + 0.5);
        const y = -height / 2 + pad + gh * (r + 0.5);
        (rand() < litRatio ? lit : dark).push([x, y]);
      }
    return { litArr: lit, darkArr: dark };
  }, [width, height, rows, cols, pad, litRatio, seed]);

  useLayoutEffect(() => {
    const d = new THREE.Object3D();
    const apply = (ref, arr) => {
      if (!ref.current) return;
      arr.forEach((p, i) => {
        d.position.set(p[0], p[1], 0);
        d.updateMatrix();
        ref.current.setMatrixAt(i, d.matrix);
      });
      ref.current.instanceMatrix.needsUpdate = true;
    };
    apply(litRef, litArr);
    apply(darkRef, darkArr);
  }, [litArr, darkArr]);

  const litMat = tone === "cyan" ? MAT.winCyan : tone === "sodium" ? MAT.winSodium : MAT.winAmber;
  return (
    <group position={position} rotation={rotation}>
      {litArr.length > 0 && (
        <instancedMesh ref={litRef} args={[null, null, litArr.length]} material={litMat} frustumCulled={false}>
          <planeGeometry args={[winW, winH]} />
        </instancedMesh>
      )}
      {darkArr.length > 0 && (
        <instancedMesh ref={darkRef} args={[null, null, darkArr.length]} material={MAT.winDark} frustumCulled={false}>
          <planeGeometry args={[winW, winH]} />
        </instancedMesh>
      )}
    </group>
  );
}

function Beacon({ position, color = "#f05d5e", speed = 2.5, size = 0.26 }) {
  const mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#1a0505", emissive: color, emissiveIntensity: 3 }),
    [color]
  );
  useFrame(({ clock }) => {
    if (scrollState.reduced) { mat.emissiveIntensity = 2; return; }
    mat.emissiveIntensity = Math.sin(clock.elapsedTime * speed) > 0.35 ? 3.4 : 0.15;
  });
  return (
    <mesh position={position} material={mat}>
      <sphereGeometry args={[size, 10, 10]} />
    </mesh>
  );
}

function LampPost({ x, z, withLight, flip }) {
  const dir = flip ? -1 : 1;
  return (
    <group position={[x, 0, z]} rotation={[0, flip ? Math.PI : 0, 0]}>
      <C p={[0, 2.9, 0]} a={[0.09, 0.14, 5.8, 8]} m={MAT.steel} />
      <B p={[0.7 * dir, 5.75, 0]} s={[1.6, 0.12, 0.14]} m={MAT.steel} />
      <B p={[1.45 * dir, 5.6, 0]} s={[0.5, 0.22, 0.3]} m={MAT.winSodium} />
      <Glow position={[1.45 * dir, 5.6, 0]} color="#d98c43" size={2.6} opacity={0.45} />
      <GlowDisc position={[1.45 * dir, 0.04, 0]} color="#d98c43" size={3.4} opacity={0.05} />
      {withLight && <pointLight position={[1.45 * dir, 5.3, 0]} color="#d98c43" intensity={20} distance={26} decay={2} />}
    </group>
  );
}

function Boiler({ q }) {
  return (
    <group position={[-22, 0, -44]}>
      <B p={[0, 18, 0]} s={[18, 36, 18]} m={MAT.panelWall} />
      {[[-8.4, -8.4], [8.4, -8.4], [-8.4, 8.4], [8.4, 8.4]].map(([x, z], i) => (
        <B key={i} p={[x, 18, z]} s={[1.1, 36, 1.1]} m={MAT.steel} />
      ))}
      {[9, 17, 25].map((y) => (
        <group key={y}>
          <B p={[0, y, 0]} s={[19, 0.5, 19]} m={MAT.steel} />
          <B p={[0, y + 0.6, 9.7]} s={[19, 0.08, 1.4]} m={MAT.steel} />
          <B p={[0, y + 1.35, 10.3]} s={[19, 0.06, 0.06]} m={MAT.steel} />
        </group>
      ))}
      {[-13.5, -4.5, 4.5, 13.5].map((x, i) => (
        <group key={i}>
          <C p={[x, 9, 9.15]} a={[0.14, 0.14, 19, 6]} m={MAT.steel} r={[0, 0, Math.PI / 4]} />
          <C p={[x, 9, -9.15]} a={[0.14, 0.14, 19, 6]} m={MAT.steel} r={[0, 0, -Math.PI / 4]} />
          {q > 0 && <C p={[x, 26, 9.15]} a={[0.12, 0.12, 15, 6]} m={MAT.steel} r={[0, 0, -Math.PI / 4.5]} />}
        </group>
      ))}
      <WindowGrid position={[0, 8, 9.06]} width={15} height={13} rows={3} cols={9} seed={11} litRatio={0.5} />
      <WindowGrid position={[0, 27, 9.06]} width={15} height={14} rows={3} cols={9} seed={23} litRatio={0.42} tone="sodium" />
      <WindowGrid position={[9.06, 18, 0]} rotation={[0, Math.PI / 2, 0]} width={15} height={24} rows={5} cols={8} seed={31} litRatio={0.38} />
      <B p={[0, 1.6, 9.12]} s={[2.4, 3.2, 0.12]} m={MAT.winSodium} />
      <B p={[5, 36.8, -3]} s={[5, 1.6, 4]} m={MAT.steelDark} />
      <C p={[-4, 37.4, 2]} a={[0.8, 1.1, 2.4, 10]} m={MAT.steel} />
      <C p={[-7, 37.1, -4]} a={[0.6, 0.9, 1.8, 10]} m={MAT.steel} />
      <Beacon position={[0, 36.9, 0]} />
      <Glow position={[0, 36.9, 0]} color="#f05d5e" size={2.2} opacity={0.55} />
    </group>
  );
}

function Chimney() {
  return (
    <group position={[-48, 0, -58]}>
      <C p={[0, 2.5, 0]} a={[3.9, 4.3, 5, 14]} m={MAT.concrete} />
      <C p={[0, 30, 0]} a={[2.4, 3.5, 50, 16]} m={MAT.chimney} />
      {[20, 34, 46].map((y) => (
        <C key={y} p={[0, y, 0]} a={[2.9, 2.9, 1.0, 14]} m={MAT.concreteLight} />
      ))}
      <C p={[0, 55.5, 0]} a={[2.1, 2.1, 2, 14]} m={MAT.concrete} />
      <Beacon position={[0, 56.9, 0]} speed={1.8} />
      <Glow position={[0, 56.9, 0]} color="#f05d5e" size={2.6} opacity={0.5} />
    </group>
  );
}

function Stack() {
  return (
    <group position={[-58, 0, -50]}>
      <C p={[0, 19, 0]} a={[1.0, 1.35, 38, 12]} m={MAT.steel} />
      <C p={[0, 38.7, 0]} a={[0.9, 0.9, 1.4, 12]} m={MAT.steelDark} />
      <Beacon position={[0, 39.8, 0]} speed={2.2} size={0.18} />
      <Glow position={[0, 39.8, 0]} color="#f05d5e" size={1.6} opacity={0.45} />
    </group>
  );
}

function CoolingTower() {
  const geo = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const f = i / 16;
      const r = 9 + 4.6 * Math.pow(Math.abs(f - 0.62) / 0.62, 1.6);
      pts.push(new THREE.Vector2(r, f * 27));
    }
    return new THREE.LatheGeometry(pts, 24);
  }, []);
  return (
    <group position={[58, 0, -58]}>
      <C p={[0, 0.7, 0]} a={[13.8, 14.2, 1.4, 24]} m={MAT.concrete} />
      <mesh geometry={geo} material={MAT.concreteLight} />
      <mesh position={[0, 27.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[11.4, 24]} />
        <meshStandardMaterial color="#07090c" roughness={1} />
      </mesh>
      <mesh position={[0, 27, 0]} rotation={[Math.PI / 2, 0, 0]} material={MAT.concrete}>
        <torusGeometry args={[11.2, 0.4, 8, 24]} />
      </mesh>
      <GlowDisc position={[0, 0.05, 0]} color="#55c8d5" size={16} opacity={0.03} />
    </group>
  );
}

function TurbineHall() {
  return (
    <group position={[16, 0, -38]}>
      <B p={[0, 6, 0]} s={[34, 12, 15]} m={MAT.corrWall} />
      <mesh position={[0, 12.4, 0]} rotation={[0, 0, Math.PI / 2]} material={MAT.steelDark}>
        <cylinderGeometry args={[7.4, 7.4, 34, 16]} />
      </mesh>
      <WindowGrid position={[0, 4, 7.56]} width={31} height={7} rows={2} cols={13} seed={41} litRatio={0.7} winW={1.3} winH={1.1} />
      <WindowGrid position={[0, 9.6, 7.56]} width={31} height={3.4} rows={1} cols={13} seed={43} litRatio={0.55} winW={1.3} winH={1.0} tone="cyan" />
      <WindowGrid position={[-17.06, 6, 0]} rotation={[0, -Math.PI / 2, 0]} width={13} height={8} rows={3} cols={6} seed={47} litRatio={0.5} />
      <B p={[-17.05, 2.2, 4]} s={[0.14, 4.4, 3]} m={MAT.winSodium} />
      {[-10, 0, 10].map((x) => (
        <group key={x} position={[x, 20.1, 0]}>
          <C p={[0, 0, 0]} a={[0.9, 1.2, 1.4, 10]} m={MAT.steel} />
          <C p={[0, 0.8, 0]} a={[1.15, 1.15, 0.25, 10]} m={MAT.steelDark} />
        </group>
      ))}
      <Beacon position={[-14, 19.9, 0]} size={0.18} speed={2.8} />
      <C p={[-2, 5, 2]} a={[0.7, 0.7, 12, 10]} m={MAT.pipeRed} r={[0, 0, Math.PI / 2]} />
      <C p={[-2, 6.4, 3.4]} a={[0.45, 0.45, 12, 10]} m={MAT.pipe} r={[0, 0, Math.PI / 2]} />
      <C p={[-8.5, 3, 2]} a={[0.7, 0.7, 5, 10]} m={MAT.pipeRed} />
      <C p={[-8.5, 6.4, 3.4]} a={[0.45, 0.45, 5.5, 10]} m={MAT.pipe} />
    </group>
  );
}

function AdminBlock() {
  return (
    <group position={[30, 0, -12]}>
      <B p={[0, 4.5, 0]} s={[14, 9, 7]} m={MAT.concreteLight} />
      <B p={[0, 9.2, 0]} s={[14.5, 0.5, 7.5]} m={MAT.steelDark} />
      <WindowGrid position={[0, 4.8, 3.56]} width={12.5} height={6.5} rows={3} cols={8} seed={53} litRatio={0.6} />
      <B p={[-4, 1.3, 3.58]} s={[1.8, 2.6, 0.12]} m={MAT.winSodium} />
      <Glow position={[-4, 1.6, 4.1]} color="#d98c43" size={2.4} opacity={0.3} />
      <GlowDisc position={[-4, 0.05, 4]} color="#d98c43" size={3} opacity={0.05} />
    </group>
  );
}

function ControlRoom() {
  return (
    <group position={[0, 0, -20]}>
      <B p={[0, 2.1, 0]} s={[10, 4.2, 7]} m={MAT.concrete} />
      <B p={[0, 4.3, 0]} s={[10.6, 0.3, 7.6]} m={MAT.steel} />
      <WindowGrid position={[0, 2.7, 3.56]} width={9} height={1.6} rows={1} cols={7} seed={61} litRatio={0.9} tone="cyan" winW={1.0} winH={1.1} />
      <B p={[3.4, 1.25, 3.55]} s={[1.6, 2.5, 0.12]} m={MAT.winSodium} />
      <C p={[-4.2, 5.4, 0]} a={[0.05, 0.05, 2.6, 6]} m={MAT.steel} />
      <Glow position={[0, 2.7, 4.1]} color="#55c8d5" size={5} opacity={0.35} />
      <B p={[2, 4.75, -1]} s={[1.4, 0.7, 1.2]} m={MAT.steel} />
      <B p={[-2.4, 4.75, 1]} s={[1.2, 0.7, 1]} m={MAT.steel} />
    </group>
  );
}

function PipeRack({ q }) {
  const xs = [-12, -6, 0, 6, 12, 18, 24, 30];
  return (
    <group position={[0, 0, -27]}>
      {xs.map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <C p={[0, 3.5, 1.6]} a={[0.16, 0.16, 7, 8]} m={MAT.steel} />
          <C p={[0, 3.5, -1.6]} a={[0.16, 0.16, 7, 8]} m={MAT.steel} />
        </group>
      ))}
      <B p={[9, 4, 1.6]} s={[44, 0.3, 0.3]} m={MAT.steel} />
      <B p={[9, 4, -1.6]} s={[44, 0.3, 0.3]} m={MAT.steel} />
      <B p={[9, 6.6, 1.6]} s={[44, 0.3, 0.3]} m={MAT.steel} />
      <B p={[9, 6.6, -1.6]} s={[44, 0.3, 0.3]} m={MAT.steel} />
      <C p={[9, 3.3, 0]} a={[0.75, 0.75, 44, q ? 14 : 10]} m={MAT.pipeRed} r={[0, 0, Math.PI / 2]} />
      <C p={[9, 4.7, 0.6]} a={[0.4, 0.4, 44, 10]} m={MAT.pipeYellow} r={[0, 0, Math.PI / 2]} />
      <C p={[9, 5.5, -0.4]} a={[0.32, 0.32, 44, 10]} m={MAT.pipeTeal} r={[0, 0, Math.PI / 2]} />
      <C p={[9, 6.2, 0.2]} a={[0.28, 0.28, 44, 10]} m={MAT.pipe} r={[0, 0, Math.PI / 2]} />
      {[-8, 2, 12, 22].map((x) => (
        <C key={x} p={[x, 3.3, 0]} a={[0.95, 0.95, 0.5, 12]} m={MAT.steel} r={[0, 0, Math.PI / 2]} />
      ))}
      {[-2, 16].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <C p={[0, 4.1, 0]} a={[0.09, 0.09, 1.6, 6]} m={MAT.steel} />
          <mesh position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]} material={MAT.safety}>
            <torusGeometry args={[0.5, 0.07, 8, 20]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Tank({ x, z, seed = 1 }) {
  return (
    <group position={[x, 0, z]}>
      <C p={[0, 4.5, 0]} a={[5.5, 5.5, 9, 20]} m={MAT.tank} />
      <C p={[0, 9.1, 0]} a={[5.6, 5.6, 0.3, 20]} m={MAT.steel} />
      <mesh position={[0, 9.7, 0]} rotation={[Math.PI / 2, 0, 0]} material={MAT.steel}>
        <torusGeometry args={[5.3, 0.06, 6, 30]} />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <B key={i} p={[-4.2 + i * 0.85, 1 + i * 1.35, 5.62 - i * 0.12]} s={[0.9, 0.09, 0.09]} m={MAT.steel} r={[0, -0.35, 0]} />
      ))}
      <WindowGrid position={[0, 4.2, 5.56]} width={7} height={4.5} rows={2} cols={4} seed={70 + seed} litRatio={0.5} winW={0.9} winH={0.8} />
      <B p={[5.56, 3, 0]} s={[0.1, 6, 0.5]} m={MAT.steelDark} />
      <B p={[5.56, 5.2, 0]} s={[0.12, 0.5, 0.5]} m={MAT.winAmber} />
      <Beacon position={[0, 10, 0]} size={0.15} speed={1.4} color="#f2b66d" />
      <GlowDisc position={[0, 0.04, 0]} color="#d98c43" size={5.5} opacity={0.04} />
    </group>
  );
}

function FlagIndonesia({ position }) {
  const ref = useRef();
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);
  useFrame(({ clock }) => {
    if (!ref.current || scrollState.reduced) return;
    const t = clock.elapsedTime * 1.8 + phase;
    const posAttr = ref.current.geometry.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const u = (x + 2.4) / 4.8;
      posAttr.setZ(i, Math.sin(u * 5 - t) * 0.22 * u);
    }
    posAttr.needsUpdate = true;
  });
  const red = useMemo(() => new THREE.MeshStandardMaterial({ color: "#b03a2c", side: THREE.DoubleSide, roughness: 0.9 }), []);
  const white = useMemo(() => new THREE.MeshStandardMaterial({ color: "#e8e4da", side: THREE.DoubleSide, roughness: 0.9 }), []);
  const h = 0.8;
  return (
    <group position={position}>
      <C p={[0, 6.5, 0]} a={[0.1, 0.13, 13, 8]} m={MAT.steel} />
      <mesh position={[0.04, 13.0, 0]} material={MAT.steel}>
        <sphereGeometry args={[0.18, 8, 8]} />
      </mesh>
      <group position={[2.44, 12.1, 0]}>
        <mesh ref={ref} material={red}>
          <planeGeometry args={[4.8, h, 18, 1]} />
        </mesh>
        <mesh position={[0, -h, 0]} material={white}>
          <planeGeometry args={[4.8, h, 18, 1]} />
        </mesh>
      </group>
      <GlowDisc position={[0, 0.05, 0]} color="#d98c43" size={2.6} opacity={0.06} />
    </group>
  );
}

function Substation() {
  return (
    <group position={[-40, 0, -16]}>
      <B p={[0, 0.06, 0]} s={[12, 0.06, 8]} m={MAT.apron} />
      {[-2.8, 2.8].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <B p={[0, 1.2, 0]} s={[2.8, 2.4, 1.9]} m={MAT.transformer} />
          {[-0.9, 0, 0.9].map((fx) => (
            <B key={fx} p={[fx, 1.2, 1.0]} s={[0.16, 2.0, 0.12]} m={MAT.steelDark} />
          ))}
          {[-0.8, 0.8].map((ix) => (
            <group key={ix} position={[ix, 2.9, 0]}>
              <C p={[0, 0, 0]} a={[0.22, 0.3, 0.5, 8]} m={MAT.insulator} />
              <C p={[0, 0.45, 0]} a={[0.14, 0.2, 0.4, 8]} m={MAT.insulator} />
              <C p={[0, 0.85, 0]} a={[0.06, 0.06, 0.5, 6]} m={MAT.steel} />
            </group>
          ))}
        </group>
      ))}
      <B p={[0, 4.0, 0]} s={[9, 0.1, 0.1]} m={MAT.pipe} />
      <Glow position={[0, 3.4, 2.5]} color="#d98c43" size={3} opacity={0.22} />
      <GlowDisc position={[0, 0.1, 0]} color="#d98c43" size={5} opacity={0.04} />
    </group>
  );
}

function ValveSkid() {
  return (
    <group position={[-8, 0, -13]}>
      <B p={[0, 0.3, 0]} s={[3.2, 0.6, 1.8]} m={MAT.steelDark} />
      <C p={[0, 1.1, 0]} a={[0.5, 0.5, 3.0, 12]} m={MAT.pipeRed} r={[0, 0, Math.PI / 2]} />
      <C p={[-1.2, 2.2, 0]} a={[0.28, 0.28, 1.4, 10]} m={MAT.pipe} />
      <mesh position={[-1.2, 3.1, 0]} rotation={[Math.PI / 2, 0, 0]} material={MAT.safety}>
        <torusGeometry args={[0.5, 0.08, 8, 20]} />
      </mesh>
      <C p={[1.2, 2.0, 0]} a={[0.28, 0.28, 1.2, 10]} m={MAT.pipeYellow} />
      <mesh position={[1.2, 2.8, 0]} rotation={[Math.PI / 2, 0, 0]} material={MAT.safety}>
        <torusGeometry args={[0.42, 0.07, 8, 20]} />
      </mesh>
      <GlowDisc position={[0, 0.05, 0]} color="#d98c43" size={2.6} opacity={0.07} />
    </group>
  );
}

function PumpUnit() {
  return (
    <group position={[6, 0, -14]}>
      <B p={[0, 0.5, 0]} s={[2.4, 1.0, 1.5]} m={MAT.steelDark} />
      <C p={[1.5, 1.2, 0]} a={[0.62, 0.62, 1.5, 12]} m={MAT.pipeRed} r={[0, 0, Math.PI / 2]} />
      <C p={[-0.6, 1.9, 0]} a={[0.3, 0.3, 1.8, 10]} m={MAT.pipe} />
      <C p={[-0.6, 2.8, 0]} a={[0.42, 0.42, 0.3, 10]} m={MAT.steel} />
      <GlowDisc position={[0, 0.05, 0]} color="#f2b66d" size={2.4} opacity={0.06} />
    </group>
  );
}

function Conveyor() {
  const { mid, quat, len, legs } = useMemo(() => {
    const A = new THREE.Vector3(26, 1, -24);
    const Bv = new THREE.Vector3(-16, 31, -40);
    const dir = Bv.clone().sub(A);
    const len = dir.length();
    const mid = A.clone().add(Bv).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir.clone().normalize());
    const legs = [0.12, 0.35, 0.58, 0.8].map((f) => {
      const p = A.clone().add(Bv.clone().sub(A).multiplyScalar(f));
      return { pos: [p.x, p.y / 2, p.z], h: Math.max(p.y, 1) };
    });
    return { mid: mid.toArray(), quat, len, legs };
  }, []);
  return (
    <group>
      <group position={mid} quaternion={quat}>
        <B p={[0, 0, 0]} s={[len, 0.7, 2.2]} m={MAT.steel} />
        <B p={[0, 0.7, 1.05]} s={[len, 0.5, 0.12]} m={MAT.safety} />
        <B p={[0, 0.7, -1.05]} s={[len, 0.5, 0.12]} m={MAT.safety} />
      </group>
      {legs.map((l, i) => (
        <C key={i} p={l.pos} a={[0.18, 0.24, l.h, 8]} m={MAT.steel} />
      ))}
      <B p={[27, 1.4, -24]} s={[5, 2.8, 4]} m={MAT.corrWarm} />
    </group>
  );
}

function Fence() {
  const ref = useRef();
  const posts = useMemo(() => {
    const arr = [];
    for (let x = -70; x <= 70; x += 4) arr.push([x, -1.2]);
    return arr;
  }, []);
  useLayoutEffect(() => {
    const d = new THREE.Object3D();
    posts.forEach((p, i) => {
      d.position.set(p[0], 0.8, p[1]);
      d.updateMatrix();
      ref.current.setMatrixAt(i, d.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [posts]);
  return (
    <group>
      <instancedMesh ref={ref} args={[null, null, posts.length]} material={MAT.steel} frustumCulled={false}>
        <cylinderGeometry args={[0.05, 0.05, 1.6, 6]} />
      </instancedMesh>
      <B p={[0, 1.45, -1.2]} s={[140, 0.04, 0.04]} m={MAT.steel} />
      <B p={[0, 0.75, -1.2]} s={[140, 0.03, 0.03]} m={MAT.steelDark} />
    </group>
  );
}

function CableReel() {
  return (
    <group position={[12, 0, -13]}>
      <mesh position={[0, 1.05, 0]} material={MAT.steel}>
        <torusGeometry args={[1.0, 0.16, 8, 24]} />
      </mesh>
      <C p={[0, 1.05, 0]} a={[0.45, 0.45, 0.5, 12]} m={MAT.steelDark} r={[Math.PI / 2, 0, 0]} />
      <C p={[0, 0.25, 0]} a={[0.12, 0.16, 0.5, 8]} m={MAT.steel} />
    </group>
  );
}

export default function Plant({ mobile }) {
  const q = mobile ? 0 : 1;
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} material={MAT.ground}>
        <planeGeometry args={[600, 600]} />
      </mesh>
      <B p={[0, 0.02, -6]} s={[180, 0.02, 9]} m={MAT.road} />
      {[-60, -45, -30, -15, 0, 15, 30, 45, 60].map((x) => (
        <B key={x} p={[x, 0.05, -6]} s={[2.2, 0.01, 0.25]} m={MAT.safety} />
      ))}
      <B p={[0, 0.015, -48]} s={[130, 0.02, 64]} m={MAT.apron} />

      <Boiler q={q} />
      <Chimney />
      <Stack />
      <CoolingTower />
      <TurbineHall />
      <AdminBlock />
      <ControlRoom />
      <PipeRack q={q} />
      <Tank x={40} z={-30} seed={1} />
      <Tank x={40} z={-44} seed={2} />
      <Substation />
      <Conveyor />
      <Fence />
      <FlagIndonesia position={[10, 0, -8]} />

      <LampPost x={-32} z={-2} withLight />
      <LampPost x={-16} z={-2} />
      <LampPost x={0} z={-2} withLight flip />
      <LampPost x={16} z={-2} />
      <LampPost x={32} z={-2} withLight />
      <LampPost x={-24} z={-10} flip />
      <LampPost x={8} z={-10} flip />
      <FlagIndonesia position={[20, 0, -4]} />

      <ValveSkid />
      <PumpUnit />
      <CableReel />
      {[-6, -3.6, -1.2, 1.2, 3.6, 6].map((x) => (
        <C key={x} p={[x, 0.45, -10.5]} a={[0.16, 0.2, 0.9, 8]} m={MAT.hazard} />
      ))}
      {[-3, 0, 3].map((x) => (
        <group key={x} position={[x, 0, -15.5]}>
          <C p={[0, 0.5, 0]} a={[0.05, 0.05, 1, 6]} m={MAT.steel} />
          <B p={[0, 0.95, 0]} s={[3.1, 0.06, 0.06]} m={MAT.steel} />
        </group>
      ))}

      {[
        [-140, -170, 90, 42],
        [-20, -190, 120, 58],
        [110, -165, 80, 36],
        [60, -150, 50, 26],
        [-90, -150, 60, 30],
      ].map(([x, z, r, h], i) => (
        <mesh key={i} position={[x, h / 2, z]} material={MAT.mountain}>
          <coneGeometry args={[r, h, 7]} />
        </mesh>
      ))}
    </group>
  );
}
