import { useMemo } from "react";
import * as THREE from "three";

export default function Sky() {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        vertexShader: `
          varying vec3 vP;
          void main() {
            vP = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vP;
          void main() {
            float h = normalize(vP).y;
            vec3 top = vec3(0.008, 0.014, 0.022);
            vec3 hor = vec3(0.055, 0.08, 0.105);
            vec3 warm = vec3(0.13, 0.085, 0.05);
            vec3 c = mix(hor, top, smoothstep(0.02, 0.55, h));
            float glow = pow(max(0.0, 1.0 - abs(h - 0.03) * 5.0), 2.2);
            c = mix(c, warm, glow * 0.45);
            gl_FragColor = vec4(c, 1.0);
          }
        `,
      }),
    []
  );
  return (
    <mesh material={mat} renderOrder={-10}>
      <sphereGeometry args={[340, 24, 16]} />
    </mesh>
  );
}
