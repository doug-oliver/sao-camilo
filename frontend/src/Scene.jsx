import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import Spine from "./Spine.jsx";
import { useScrollProgress } from "./useScrollProgress.js";

export default function Scene() {
  const progress = useScrollProgress();
  return (
    <div className="scene" aria-hidden="true">
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 10], fov: 35 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 5]} intensity={1.3} color="#fff4e2" />
        <Suspense fallback={null}>
          <Spine progress={progress} />
        </Suspense>
        <Environment files="/hdri/studio.exr" />
      </Canvas>
    </div>
  );
}