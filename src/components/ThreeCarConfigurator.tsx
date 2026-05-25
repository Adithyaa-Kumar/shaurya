"use client";

import { useEffect, useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

interface ConfiguratorProps {
  activeMachineId?: string; // "sr26" | "sr24" | "sr22"
}

function ClientOnly({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;
  return <>{children}</>;
}

// 3D CFD Aero Particles
function AeroParticles({ count = 80 }) {
  const pointsRef = useRef<THREE.Points>(null);
  
  const particles = useRef(
    Array.from({ length: count }, () => ({
      x: -6 + Math.random() * 12,
      y: -1 + Math.random() * 2,
      z: -4 + Math.random() * 8,
      speed: 0.16 + Math.random() * 0.1,
    }))
  );

  useFrame(() => {
    if (!pointsRef.current) return;
    
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const p = particles.current[i];
      p.z += p.speed;
      
      if (p.z > 4) {
        p.z = -4;
        p.x = -6 + Math.random() * 12;
        p.y = -0.5 + Math.random() * 1.5;
      }
      
      positions[i * 3] = p.x;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z;
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  const tempPositions = new Float32Array(count * 3);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[tempPositions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#FF5A1F"
        size={0.035}
        transparent
        opacity={0.35}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Procedural 3D Racecar Mesh Component with Multi-Model profiles
function FormulaCar({ activeMachineId = "sr26" }: { activeMachineId: string }) {
  const carGroupRef = useRef<THREE.Group>(null);
  const wheelsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!carGroupRef.current) return;
    
    // Idle rotation
    carGroupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;

    // Mouse movement response
    const mouseX = state.pointer.x * 0.15;
    const mouseY = state.pointer.y * 0.15;
    carGroupRef.current.rotation.x = THREE.MathUtils.lerp(carGroupRef.current.rotation.x, mouseY, 0.1);
    carGroupRef.current.rotation.z = THREE.MathUtils.lerp(carGroupRef.current.rotation.z, -mouseX, 0.1);

    // Spin wheels
    if (wheelsRef.current) {
      wheelsRef.current.children.forEach((wheel) => {
        wheel.rotation.x = state.clock.getElapsedTime() * 1.6;
      });
    }
  });

  // Material and styling parameters based on model ID
  const isSR26 = activeMachineId === "sr26";
  const isSR24 = activeMachineId === "sr24";
  const isSR22 = activeMachineId === "sr22";

  return (
    <group ref={carGroupRef} position={[0, -0.2, 0]}>
      {/* 1. CHASSIS CORE */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.9, 0.5, 3]} />
        <meshStandardMaterial 
          color={isSR26 ? "#0B0B0B" : isSR24 ? "#181818" : "#A0A0A0"} 
          roughness={isSR22 ? 0.2 : 0.7} 
          metalness={isSR22 ? 0.9 : 0.85} 
          wireframe={isSR24} // Spaceframe look for combustion
        />
      </mesh>
      
      {/* Front Nosecone taper */}
      <mesh position={[0, -0.05, 1.8]} rotation={[0.08, 0, 0]} castShadow>
        <boxGeometry args={[0.6, 0.35, 1.2]} />
        <meshStandardMaterial 
          color={isSR26 ? "#0B0B0B" : isSR24 ? "#181818" : "#A0A0A0"} 
          roughness={isSR22 ? 0.2 : 0.7} 
          metalness={isSR22 ? 0.9 : 0.8}
          wireframe={isSR24} 
        />
      </mesh>

      {/* 2. POWERTRAIN CORE */}
      {isSR26 && (
        // Glowing orange accumulator cells
        <mesh position={[0, -0.05, 0]}>
          <boxGeometry args={[0.7, 0.38, 1.4]} />
          <meshStandardMaterial 
            color="#FF5A1F" 
            emissive="#FF5A1F" 
            emissiveIntensity={0.8} 
            wireframe
          />
        </mesh>
      )}

      {isSR24 && (
        // Exposed Combustion Engine blocks
        <group position={[0, 0.1, -0.4]}>
          <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.6, 8]} />
            <meshStandardMaterial color="#FF5A1F" roughness={0.3} metalness={0.9} />
          </mesh>
          {/* Cylinder headers */}
          <mesh position={[0, 0.15, 0.1]} castShadow>
            <boxGeometry args={[0.3, 0.15, 0.3]} />
            <meshStandardMaterial color="#333" />
          </mesh>
        </group>
      )}

      {isSR22 && (
        // High density cooling core
        <mesh position={[0, -0.05, 0]}>
          <boxGeometry args={[0.72, 0.4, 1.2]} />
          <meshStandardMaterial color="#FF5A1F" emissive="#FF5A1F" emissiveIntensity={0.3} />
        </mesh>
      )}

      {/* 3. COCKPIT SEAT */}
      <mesh position={[0, 0.35, -0.2]} castShadow>
        <boxGeometry args={[0.6, 0.15, 0.8]} />
        <meshStandardMaterial color={isSR26 ? "#FF5A1F" : "#111"} roughness={0.5} />
      </mesh>
      {/* Roll hoop */}
      <mesh position={[0, 0.6, -0.6]} rotation={[0.1, 0, 0]} castShadow>
        <torusGeometry args={[0.25, 0.04, 8, 24]} />
        <meshStandardMaterial color="#000" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* 4. AERODYNAMIC WINGS */}
      {/* Front Wing */}
      <group position={[0, -0.2, 2.4]}>
        <mesh castShadow>
          <boxGeometry args={[isSR22 ? 2.8 : 2.5, 0.05, 0.4]} />
          <meshStandardMaterial color={isSR24 ? "#181818" : "#FF5A1F"} metalness={0.5} />
        </mesh>
        {/* Endplates */}
        <mesh position={[isSR22 ? -1.4 : -1.25, 0.08, 0]} castShadow>
          <boxGeometry args={[0.04, 0.24, 0.45]} />
          <meshStandardMaterial color="#0B0B0B" roughness={0.7} />
        </mesh>
        <mesh position={[isSR22 ? 1.4 : 1.25, 0.08, 0]} castShadow>
          <boxGeometry args={[0.04, 0.24, 0.45]} />
          <meshStandardMaterial color="#0B0B0B" roughness={0.7} />
        </mesh>
      </group>

      {/* Rear Wing */}
      <group position={[0, 0.6, -1.6]}>
        <mesh castShadow>
          <boxGeometry args={[isSR22 ? 2.0 : 1.8, 0.05, 0.5]} />
          <meshStandardMaterial color={isSR24 ? "#181818" : "#FF5A1F"} metalness={0.5} />
        </mesh>
        <mesh position={[0, -0.15, -0.05]} castShadow>
          <boxGeometry args={[isSR22 ? 2.0 : 1.8, 0.05, 0.4]} />
          <meshStandardMaterial color={isSR24 ? "#181818" : "#FF5A1F"} metalness={0.5} />
        </mesh>
        {/* Rear Supports */}
        <mesh position={[-0.4, -0.4, 0.1]} rotation={[0.4, 0, 0]} castShadow>
          <boxGeometry args={[0.05, 0.8, 0.05]} />
          <meshStandardMaterial color="#000" />
        </mesh>
        <mesh position={[0.4, -0.4, 0.1]} rotation={[0.4, 0, 0]} castShadow>
          <boxGeometry args={[0.05, 0.8, 0.05]} />
          <meshStandardMaterial color="#000" />
        </mesh>
      </group>

      {/* Sidepods */}
      <mesh position={[-0.55, -0.08, 0.4]} rotation={[0, 0.12, 0]} castShadow>
        <boxGeometry args={[0.3, 0.35, 1.4]} />
        <meshStandardMaterial color="#0B0B0B" roughness={0.7} />
      </mesh>
      <mesh position={[0.55, -0.08, 0.4]} rotation={[0, -0.12, 0]} castShadow>
        <boxGeometry args={[0.3, 0.35, 1.4]} />
        <meshStandardMaterial color="#0B0B0B" roughness={0.7} />
      </mesh>

      {/* 5. SUSPENSION WISHBONES */}
      <group>
        <mesh position={[-0.75, -0.1, 1.6]} rotation={[0, 0, -0.2]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.8]} />
          <meshStandardMaterial color="#1F1F1F" />
        </mesh>
        <mesh position={[0.75, -0.1, 1.6]} rotation={[0, 0, 0.2]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.8]} />
          <meshStandardMaterial color="#1F1F1F" />
        </mesh>
        <mesh position={[-0.75, -0.1, -1.0]} rotation={[0, 0, -0.2]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.8]} />
          <meshStandardMaterial color="#1F1F1F" />
        </mesh>
        <mesh position={[0.75, -0.1, -1.0]} rotation={[0, 0, 0.2]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.8]} />
          <meshStandardMaterial color="#1F1F1F" />
        </mesh>
      </group>

      {/* 6. FOUR WHEELS */}
      <group ref={wheelsRef}>
        {/* Front Left */}
        <mesh position={[-1.15, -0.15, 1.6]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.45, 24]} />
          <meshStandardMaterial color="#000" roughness={0.8} />
        </mesh>
        {/* Front Right */}
        <mesh position={[1.15, -0.15, 1.6]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.45, 24]} />
          <meshStandardMaterial color="#000" roughness={0.8} />
        </mesh>
        {/* Rear Left */}
        <mesh position={[-1.2, -0.15, -1.0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.46, 0.46, 0.55, 24]} />
          <meshStandardMaterial color="#000" roughness={0.8} />
        </mesh>
        {/* Rear Right */}
        <mesh position={[1.2, -0.15, -1.0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.46, 0.46, 0.55, 24]} />
          <meshStandardMaterial color="#000" roughness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

export default function ThreeCarConfigurator({ activeMachineId = "sr26" }: ConfiguratorProps) {
  const [telemetry, setTelemetry] = useState({
    rpm: 0,
    speed: 0,
    temp: 65,
    battery: 98,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTelemetry({
        rpm: Math.floor(10000 + Math.random() * 2200),
        speed: Math.floor(85 + Math.random() * 20),
        temp: Math.floor(62 + Math.random() * 5),
        battery: Math.floor(95 + Math.random() * 3),
      });
    }, 120);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-full relative select-none">
      
      <ClientOnly>
        <Canvas shadows className="w-full h-full block">
          <color attach="background" args={["#050505"]} />
          
          <ambientLight intensity={0.65} />
          
          <spotLight
            position={[10, 15, 10]}
            angle={0.4}
            penumbra={1}
            intensity={1.8}
            castShadow
            shadow-mapSize={[2048, 2048]}
            shadow-bias={-0.0001}
            color="#FF5A1F"
          />
          
          <directionalLight position={[-10, 5, -10]} intensity={0.8} color="#FF7043" />
          <pointLight position={[0, 2, 0]} intensity={1.5} color="#FF5A1F" />

          {/* Model Core with activeMachineId prop passed down */}
          <FormulaCar activeMachineId={activeMachineId} />
          
          <AeroParticles count={100} />

          <gridHelper 
            args={[30, 30, "#FF5A1F", "#121212"]} 
            position={[0, -0.85, 0]} 
          />

          <PerspectiveCamera makeDefault position={[0, 1.4, 4.2]} fov={50} />
          <OrbitControls 
            enableZoom={false} 
            maxPolarAngle={Math.PI / 2 + 0.1}
            minPolarAngle={Math.PI / 6}
            autoRotate={false}
          />
        </Canvas>
      </ClientOnly>

      {/* Cyber HUD left overlay */}
      <div className="absolute top-6 left-6 font-mono text-[9px] text-zinc-400 border border-brand-orange/10 p-4 bg-[#050505]/95 backdrop-blur-md hud-corners z-10 w-[210px] space-y-2">
        <div className="flex justify-between items-center text-brand-orange font-semibold pb-1 border-b border-zinc-900">
          <span>WEBGL3D_TUNNEL_LOG</span>
          <span className="animate-pulse">● CALIBRATED</span>
        </div>
        <div className="space-y-1 text-zinc-400">
          <div className="flex justify-between">
            <span>ACTIVE PROFILE:</span>
            <span className="text-white uppercase">{activeMachineId}</span>
          </div>
          <div className="flex justify-between">
            <span>DRAG COEFFICIENT:</span>
            <span className="text-white">
              {activeMachineId === "sr26" ? "0.36 Cd" : activeMachineId === "sr24" ? "0.42 Cd" : "0.34 Cd"}
            </span>
          </div>
          <div className="flex justify-between">
            <span>CFD MESH RESOLUTION:</span>
            <span className="text-emerald-500">12.5M NODES</span>
          </div>
          <div className="flex justify-between">
            <span>TORSIONAL RIGIDITY:</span>
            <span className="text-white font-bold">2450 Nm/Deg</span>
          </div>
        </div>
        <div className="pt-2">
          <div className="hud-label text-[7px] text-zinc-500 mb-1">AERO FLUID STABILITY</div>
          <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
            <div className="h-full bg-brand-orange w-[94%]" />
          </div>
        </div>
      </div>

      {/* Cyber HUD right overlay */}
      <div className="absolute bottom-6 right-6 font-mono text-[9px] text-zinc-400 border border-brand-orange/10 p-4 bg-[#050505]/95 backdrop-blur-md hud-corners z-10 w-[210px] space-y-2">
        <div className="flex justify-between items-center text-brand-orange font-semibold pb-1 border-b border-zinc-900">
          <span>ACTIVE DRIVE TELEMETRY</span>
          <span>SR-26 CORE</span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between">
            <span>MOTOR SPEED:</span>
            <span className="text-white font-bold">{telemetry.speed} KM/H</span>
          </div>
          <div className="flex justify-between">
            <span>MOTOR ROTATION:</span>
            <span className="text-white">{telemetry.rpm.toLocaleString()} RPM</span>
          </div>
          <div className="flex justify-between">
            <span>BATTERY CELL CHARGE:</span>
            <span className="text-emerald-400 font-bold">{telemetry.battery}%</span>
          </div>
          <div className="flex justify-between">
            <span>INVERTER TEMP:</span>
            <span className="text-white">{telemetry.temp}°C</span>
          </div>
        </div>
        <div className="pt-2">
          <div className="hud-label text-[7px] text-zinc-500 mb-1">TRACTIVE INVERTER DUTY</div>
          <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
            <div className="h-full bg-brand-orange w-[85%] animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
