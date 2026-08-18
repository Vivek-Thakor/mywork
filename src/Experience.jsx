import { useRef, useEffect, useState, Suspense } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  ContactShadows,
  Float,
  SpotLight,
  MeshDistortMaterial,
  Sphere,
  Torus,
  Box,
  Cylinder,
  Text3D,
  Center,
} from "@react-three/drei";
import * as THREE from "three";

/* ─── Mouse tracker (normalised -1 → 1) ─── */
function useMouseParallax() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handle = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);
  return mouse;
}

/* ─── Placeholder Avatar ─── */
function AvatarPlaceholder({ mouse }) {
  const groupRef = useRef();
  const coreRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const particlesRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Mouse parallax rotation
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.x * 0.4,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouse.y * 0.2,
        0.05
      );
    }

    // Idle animations
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.3;
      coreRef.current.material.distort = 0.3 + Math.sin(t * 0.8) * 0.1;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.5;
      ring1Ref.current.rotation.z = t * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = t * 0.4;
      ring2Ref.current.rotation.x = t * -0.3;
    }
  });

  return (
    <group ref={groupRef} position={[2, -1, 0]}>
      {/* Core orb */}
      <Sphere ref={coreRef} args={[0.7, 64, 64]}>
        <MeshDistortMaterial
          color="#00d4ff"
          emissive="#0066aa"
          emissiveIntensity={0.4}
          roughness={0.1}
          metalness={0.8}
          distort={0.3}
          speed={2}
        />
      </Sphere>

      {/* Inner glow sphere */}
      <Sphere args={[0.65, 32, 32]}>
        <meshBasicMaterial color="#00aaff" transparent opacity={0.08} />
      </Sphere>

      {/* Orbital ring 1 */}
      <Torus ref={ring1Ref} args={[1.15, 0.018, 16, 100]}>
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={1}
          roughness={0}
          metalness={1}
        />
      </Torus>

      {/* Orbital ring 2 */}
      <Torus ref={ring2Ref} args={[1.4, 0.012, 16, 100]} rotation={[Math.PI / 3, 0, 0]}>
        <meshStandardMaterial
          color="#7c3aed"
          emissive="#7c3aed"
          emissiveIntensity={0.8}
          roughness={0}
          metalness={1}
        />
      </Torus>

      {/* Floating accent cubes */}
      {[...Array(6)].map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const r = 1.7;
        return (
          <FloatingCube
            key={i}
            position={[Math.cos(angle) * r, Math.sin(angle) * r * 0.3, Math.sin(angle) * r * 0.5]}
            phase={i * 1.05}
            size={0.06 + (i % 3) * 0.02}
          />
        );
      })}

      {/* Base pedestal */}
      <Cylinder args={[0.4, 0.5, 0.05, 32]} position={[0, -1.1, 0]}>
        <meshStandardMaterial
          color="#111827"
          roughness={0.2}
          metalness={0.9}
          envMapIntensity={2}
        />
      </Cylinder>
      <Cylinder args={[0.3, 0.4, 0.03, 32]} position={[0, -1.07, 0]}>
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.6}
          roughness={0}
          metalness={1}
        />
      </Cylinder>
    </group>
  );
}

function FloatingCube({ position, phase, size }) {
  const ref = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t + phase) * 0.12;
      ref.current.rotation.x = t * 0.8 + phase;
      ref.current.rotation.y = t * 0.5 + phase;
    }
  });
  return (
    <Box ref={ref} args={[size, size, size]} position={position}>
      <meshStandardMaterial
        color="#00d4ff"
        emissive="#00d4ff"
        emissiveIntensity={0.9}
        roughness={0}
        metalness={1}
      />
    </Box>
  );
}

/* ─── Background grid ─── */
function GridPlane() {
  return (
    <gridHelper
      args={[20, 30, "#0a1628", "#0a1628"]}
      position={[0, -2.2, -2]}
      rotation={[0, 0, 0]}
    />
  );
}

/* ─── Particle field ─── */
function ParticleField() {
  const ref = useRef();
  const count = 120;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
  }

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.012;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#00d4ff" transparent opacity={0.5} sizeAttenuation />
    </points>
  );
}

/* ─── Main Experience ─── */
export default function Experience() {
  const mouse = useMouseParallax();

  return (
    <>
      <color attach="background" args={["#030303"]} />
      <fog attach="fog" args={["#030303", 8, 22]} />

      <ambientLight intensity={0.15} color="#1a2a4a" />

      {/* Key spotlight */}
      <SpotLight
        position={[4, 6, 2]}
        angle={0.35}
        penumbra={0.8}
        intensity={80}
        color="#00d4ff"
        castShadow
        shadow-bias={-0.001}
        distance={16}
      />

      {/* Fill light */}
      <pointLight position={[-3, 2, 3]} intensity={6} color="#7c3aed" />

      {/* Rim light */}
      <pointLight position={[0, -1, 4]} intensity={3} color="#00d4ff" />

      <Environment preset="night" />

      <Suspense fallback={null}>
        <Float
          speed={1.4}
          rotationIntensity={0.2}
          floatIntensity={0.5}
          floatingRange={[-0.08, 0.08]}
        >
          <AvatarPlaceholder mouse={mouse} />
        </Float>
      </Suspense>

      <ContactShadows
        position={[2, -2.18, 0]}
        opacity={0.55}
        scale={4}
        blur={2.5}
        far={3}
        color="#00d4ff"
      />

      <GridPlane />
      <ParticleField />
    </>
  );
}
