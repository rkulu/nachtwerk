import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState } from "@/lib/scrollState";

// Chapter camera waypoints: entrance -> operator -> toolkit -> work -> journey -> afterlight
const CAM = [
  new THREE.Vector3(0, 6.5, 64),
  new THREE.Vector3(18, 3.4, -4),
  new THREE.Vector3(4, 3.4, -25),
  new THREE.Vector3(-2, 2.8, -28),
  new THREE.Vector3(10, 16, -24),
  new THREE.Vector3(0, 30, 76),
];
const TGT = [
  new THREE.Vector3(0, 16, -40),
  new THREE.Vector3(-6, 5, -32),
  new THREE.Vector3(-20, 7, -36),
  new THREE.Vector3(26, 4, -32),
  new THREE.Vector3(-24, 26, -44),
  new THREE.Vector3(0, 14, -40),
];
// Wider, safer framing for small screens
const CAM_M = [
  new THREE.Vector3(0, 11, 86),
  new THREE.Vector3(30, 8, 6),
  new THREE.Vector3(12, 5, -12),
  new THREE.Vector3(-6, 4.5, -16),
  new THREE.Vector3(16, 24, -10),
  new THREE.Vector3(0, 32, 94),
];
const TGT_M = [
  new THREE.Vector3(0, 13, -40),
  new THREE.Vector3(-6, 5, -32),
  new THREE.Vector3(-18, 7, -34),
  new THREE.Vector3(26, 4, -32),
  new THREE.Vector3(-24, 26, -44),
  new THREE.Vector3(0, 11, -40),
];

const smooth = (x) => x * x * (3 - 2 * x);

export default function CameraRig() {
  const { camera } = useThree();
  const pos = useRef(CAM[0].clone());
  const tgt = useRef(TGT[0].clone());
  const tmpP = useMemo(() => new THREE.Vector3(), []);
  const tmpT = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const { t, marks, reduced, mobile } = scrollState;
    const m = marks && marks.length === 6 ? marks : [0, 0.2, 0.4, 0.6, 0.8, 1];
    const CAMS = mobile ? CAM_M : CAM;
    const TGTS = mobile ? TGT_M : TGT;

    let i = 0;
    for (let k = 0; k < 5; k++) if (t >= m[k]) i = k;
    const span = Math.max(m[i + 1] - m[i], 1e-4);
    const local = smooth(THREE.MathUtils.clamp((t - m[i]) / span, 0, 1));

    tmpP.lerpVectors(CAMS[i], CAMS[i + 1], local);
    tmpT.lerpVectors(TGTS[i], TGTS[i + 1], local);

    const lam = reduced ? 14 : 2.6;
    pos.current.x = THREE.MathUtils.damp(pos.current.x, tmpP.x, lam, dt);
    pos.current.y = THREE.MathUtils.damp(pos.current.y, tmpP.y, lam, dt);
    pos.current.z = THREE.MathUtils.damp(pos.current.z, tmpP.z, lam, dt);
    tgt.current.x = THREE.MathUtils.damp(tgt.current.x, tmpT.x, lam + 0.6, dt);
    tgt.current.y = THREE.MathUtils.damp(tgt.current.y, tmpT.y, lam + 0.6, dt);
    tgt.current.z = THREE.MathUtils.damp(tgt.current.z, tmpT.z, lam + 0.6, dt);

    const time = clock.elapsedTime;
    const swayX = reduced ? 0 : Math.sin(time * 0.32) * 0.3;
    const swayY = reduced ? 0 : Math.sin(time * 0.21 + 1.3) * 0.18;

    camera.position.set(pos.current.x + swayX, pos.current.y + swayY, pos.current.z);
    camera.lookAt(tgt.current);
  });

  return null;
}
