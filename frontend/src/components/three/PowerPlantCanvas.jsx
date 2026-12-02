import { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { scrollState } from "@/lib/scrollState";
import Plant from "./Plant";
import Steam from "./Steam";
import CameraRig from "./CameraRig";
import Sky from "./Sky";

function webglOK() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch (e) {
    return false;
  }
}

function StaticBackdrop() {
  return (
    <div
      data-testid="webgl-fallback"
      className="fixed inset-0 z-0 bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(7,10,13,.7), rgba(7,10,13,.92)), url(https://images.unsplash.com/photo-1629447388369-760612337eff?crop=entropy&cs=srgb&fm=jpg&q=80)",
      }}
    />
  );
}

export default function PowerPlantCanvas({ onReady }) {
  const ok = useMemo(webglOK, []);
  const mobile = useMemo(() => window.matchMedia("(max-width: 767px)").matches, []);
  scrollState.mobile = mobile;
  const reduced = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  if (!ok) return <StaticBackdrop />;

  return (
    <div
      className="fixed inset-0 z-0"
      data-testid="plant-canvas"
      role="img"
      aria-label="Interactive 3D rendering of a steam power plant complex at night"
    >
      <Canvas
        flat
        gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
        dpr={[1, mobile ? 1.3 : 1.75]}
        camera={{ fov: mobile ? 63 : 55, near: 0.5, far: 700, position: [0, 6.5, 64] }}
        onCreated={({ gl }) => {
          gl.setClearColor("#0A0E13");
          setTimeout(onReady, 400);
        }}
      >
        <fogExp2 attach="fog" args={["#0A0E13", mobile ? 0.005 : 0.004]} />
        <Suspense fallback={null}>
          <Sky />
          <ambientLight color="#2a3b4c" intensity={1.7} />
          <hemisphereLight args={["#1e2f3f", "#0a0e13", 1.5]} />
          <directionalLight position={[-50, 70, 60]} intensity={2.3} color="#54708c" />
          <directionalLight position={[30, 45, 130]} intensity={2.6} color="#5e7d8c" />
          <directionalLight position={[60, 40, -120]} intensity={0.9} color="#3c5068" />
          <pointLight position={[-16, 5.6, -2]} color="#d98c43" intensity={26} distance={30} decay={2} />
          <pointLight position={[16, 5.6, -2]} color="#d98c43" intensity={26} distance={30} decay={2} />
          <pointLight position={[32, 5.6, -2]} color="#d98c43" intensity={22} distance={28} decay={2} />
          <pointLight position={[0, 3, -17]} color="#55c8d5" intensity={9} distance={18} decay={2} />
          <pointLight position={[-22, 3, -33]} color="#f2b66d" intensity={70} distance={45} decay={2} />
          <pointLight position={[16, 6, -30]} color="#f2b66d" intensity={45} distance={38} decay={2} />
          <Plant mobile={mobile} />
          <Steam mobile={mobile} />
          <Stars radius={240} depth={60} count={mobile ? 1200 : 2400} factor={5} saturation={0} fade speed={0.5} />
          {!mobile && !reduced && (
            <EffectComposer multisampling={0}>
              <Bloom intensity={0.55} luminanceThreshold={0.55} luminanceSmoothing={0.25} mipmapBlur />
            </EffectComposer>
          )}
        </Suspense>
        <CameraRig />
      </Canvas>
    </div>
  );
}
