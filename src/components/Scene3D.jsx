
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sparkles,
} from "@react-three/drei";

function EnergyOrb() {
  const orbRef = useRef(null);
  const satellitesRef = useRef(null);

  useFrame((state, delta) => {
    if (orbRef.current) {
      orbRef.current.rotation.y += delta * 0.12;
      orbRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
    }

    if (satellitesRef.current) {
      satellitesRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <>
      {/* Main glowing orb */}
      <Float
        speed={1.5}
        rotationIntensity={0.2}
        floatIntensity={0.5}
      >
        <mesh ref={orbRef} scale={1.4}>
          <icosahedronGeometry args={[1, 5]} />

          <MeshDistortMaterial
            color="#9333ea"
            emissive="#6d28d9"
            emissiveIntensity={1.1}
            metalness={0.45}
            roughness={0.15}
            distort={0.22}
            speed={1.5}
          />
        </mesh>
      </Float>

      {/* Small floating particles */}
      <Sparkles
        count={90}
        scale={4}
        size={2.5}
        speed={0.4}
        opacity={0.8}
        color="#c084fc"
      />

      {/* Tiny orbiting energy particles */}
      <group ref={satellitesRef}>
        <mesh position={[2, 0.5, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color="#e9d5ff" />
        </mesh>

        <mesh position={[-1.8, -0.7, 0.5]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color="#a855f7" />
        </mesh>

        <mesh position={[0.5, 1.8, -0.5]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color="#d8b4fe" />
        </mesh>
      </group>
    </>
  );
}

function Scene3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />

        <pointLight
          position={[4, 4, 4]}
          intensity={25}
          color="#a855f7"
        />

        <pointLight
          position={[-4, -3, 2]}
          intensity={15}
          color="#7e22ce"
        />

        <EnergyOrb />
      </Canvas>
    </div>
  );
}

export default Scene3D;
