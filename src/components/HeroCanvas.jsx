import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Stars } from "@react-three/drei";
import { useRef } from "react";

function Orb({ position, color, scale }) {
  const ref = useRef(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.15;
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.12;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={1.8}>
      <Sphere ref={ref} args={[1, 64, 64]} scale={scale} position={position}>
        <MeshDistortMaterial color={color} distort={0.35} speed={2.6} roughness={0.1} />
      </Sphere>
    </Float>
  );
}

export default function HeroCanvas() {
  return (
    <div className="absolute inset-0 opacity-90">
      <Canvas camera={{ position: [0, 0, 8], fov: 55 }}>
        <ambientLight intensity={1.6} />
        <directionalLight position={[2, 4, 3]} intensity={3} color="#7f8cff" />
        <Orb position={[-2.8, 1.2, -1.5]} color="#5f7cff" scale={1.25} />
        <Orb position={[2.5, -0.5, -2]} color="#53f8ff" scale={0.95} />
        <Orb position={[0.2, -1.8, -1]} color="#ae73ff" scale={0.8} />
        <Stars radius={80} depth={50} count={3000} factor={4} saturation={0} fade speed={0.65} />
      </Canvas>
    </div>
  );
}
