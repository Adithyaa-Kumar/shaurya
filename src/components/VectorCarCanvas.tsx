"use client";

import { useEffect, useRef, useState } from "react";

// Define 3D Vector interface
interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Edge {
  a: number;
  b: number;
  color: string;
  width: number;
}

export default function VectorCarCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Rotation angles
  const [angleX, setAngleX] = useState(0.2);
  const [angleY, setAngleY] = useState(0.6);
  const isDragging = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });
  const [speed, setSpeed] = useState(0);

  // Active Telemetry for HUD
  const [telemetry, setTelemetry] = useState({
    rpm: 0,
    speed: 0,
    temp: 72,
    downforce: 0,
  });

  useEffect(() => {
    // Generate telemetry updates
    const interval = setInterval(() => {
      const activeSpeed = Math.floor(60 + Math.random() * 40);
      const activeRpm = Math.floor(9500 + Math.random() * 2000);
      const activeTemp = Math.floor(82 + Math.random() * 4);
      const activeDf = Math.floor(1800 + Math.random() * 300);
      setTelemetry({
        speed: activeSpeed,
        rpm: activeRpm,
        temp: activeTemp,
        downforce: activeDf,
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let localAngleY = 0.6;
    let localAngleX = 0.2;
    
    // Wind Tunnel / CFD Aero Particles
    const particles: { x: number; y: number; z: number; speed: number; len: number }[] = [];
    const maxParticles = 60;
    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: -400 + Math.random() * 800,
        y: -100 + Math.random() * 200,
        z: -150 + Math.random() * 300,
        speed: 15 + Math.random() * 20,
        len: 10 + Math.random() * 40,
      });
    }

    // 3D Points defining a simplified Formula Student racecar
    // Center is (0,0,0)
    const points: Point3D[] = [
      // Monocoque Chassis Nosecone
      { x: 260, y: 35, z: 0 },    // 0: Nose tip
      { x: 200, y: 20, z: -15 },  // 1: Nose upper left
      { x: 200, y: 20, z: 15 },   // 2: Nose upper right
      { x: 200, y: 45, z: -20 },  // 3: Nose lower left
      { x: 200, y: 45, z: 20 },   // 4: Nose lower right
      
      // Cockpit / Driver Area
      { x: 40, y: -10, z: -35 },  // 5: Cockpit top left front
      { x: 40, y: -10, z: 35 },   // 6: Cockpit top right front
      { x: -50, y: -25, z: -35 }, // 7: Main roll hoop top left
      { x: -50, y: -25, z: 35 },  // 8: Main roll hoop top right
      { x: -60, y: 45, z: -40 },  // 9: Underbody left
      { x: -60, y: 45, z: 40 },   // 10: Underbody right
      
      // Front Wing (Aerodynamics)
      { x: 270, y: 55, z: -110 }, // 11: Front wing left tip
      { x: 270, y: 55, z: 110 },  // 12: Front wing right tip
      { x: 250, y: 35, z: -110 }, // 13: Front wing left upper
      { x: 250, y: 35, z: 110 },  // 14: Front wing right upper
      { x: 240, y: 55, z: 0 },    // 15: Front wing center mount
      
      // Rear Wing (Aerodynamics)
      { x: -180, y: -90, z: -60 }, // 16: Rear wing top left
      { x: -180, y: -90, z: 60 },  // 17: Rear wing top right
      { x: -240, y: -90, z: -60 }, // 18: Rear wing top left back
      { x: -240, y: -90, z: 60 },  // 19: Rear wing top right back
      { x: -180, y: -15, z: -55 }, // 20: Rear wing lower support left
      { x: -180, y: -15, z: 55 },  // 21: Rear wing lower support right
      
      // Front Wheels & Suspension
      { x: 160, y: 35, z: -90 },  // 22: Front wheel left center
      { x: 160, y: 35, z: 90 },   // 23: Front wheel right center
      // Rear Wheels & Suspension
      { x: -120, y: 35, z: -95 }, // 24: Rear wheel left center
      { x: -120, y: 35, z: 95 },  // 25: Rear wheel right center
      
      // Sidepods / Radiator Intakes
      { x: 80, y: 15, z: -55 },   // 26: Sidepod left intake
      { x: 80, y: 15, z: 55 },    // 27: Sidepod right intake
      { x: -40, y: 25, z: -60 },  // 28: Sidepod left rear
      { x: -40, y: 25, z: 60 },   // 29: Sidepod right rear
    ];

    // Edges connecting coordinates
    const edges: Edge[] = [
      // Nosecone outer structure
      { a: 0, b: 1, color: "#E2E8F0", width: 1.5 },
      { a: 0, b: 2, color: "#E2E8F0", width: 1.5 },
      { a: 0, b: 3, color: "#FF0E3C", width: 1.5 },
      { a: 0, b: 4, color: "#FF0E3C", width: 1.5 },
      { a: 1, b: 2, color: "#E2E8F0", width: 1 },
      { a: 3, b: 4, color: "#FF0E3C", width: 1.2 },
      { a: 1, b: 3, color: "#E2E8F0", width: 1 },
      { a: 2, b: 4, color: "#E2E8F0", width: 1 },
      
      // Chassis to Cockpit
      { a: 1, b: 5, color: "#E2E8F0", width: 1.5 },
      { a: 2, b: 6, color: "#E2E8F0", width: 1.5 },
      { a: 3, b: 9, color: "#FF0E3C", width: 1.5 },
      { a: 4, b: 10, color: "#FF0E3C", width: 1.5 },
      
      // Cockpit structure
      { a: 5, b: 6, color: "#E2E8F0", width: 1 },
      { a: 5, b: 7, color: "#E2E8F0", width: 2 },
      { a: 6, b: 8, color: "#E2E8F0", width: 2 },
      { a: 7, b: 8, color: "#FF0E3C", width: 2 }, // Main Roll Hoop
      { a: 7, b: 9, color: "#E2E8F0", width: 1.5 },
      { a: 8, b: 10, color: "#E2E8F0", width: 1.5 },
      { a: 9, b: 10, color: "#FF0E3C", width: 1.5 },
      
      // Front Aerodynamic Wing
      { a: 0, b: 15, color: "#FF0E3C", width: 2 },
      { a: 15, b: 11, color: "#FF0E3C", width: 2.5 },
      { a: 15, b: 12, color: "#FF0E3C", width: 2.5 },
      { a: 11, b: 13, color: "#E2E8F0", width: 1.5 },
      { a: 12, b: 14, color: "#E2E8F0", width: 1.5 },
      { a: 13, b: 14, color: "#FF0E3C", width: 1 },
      
      // Rear Aerodynamic Wing
      { a: 7, b: 20, color: "#E2E8F0", width: 1 },
      { a: 8, b: 21, color: "#E2E8F0", width: 1 },
      { a: 20, b: 16, color: "#FF0E3C", width: 2 },
      { a: 21, b: 17, color: "#FF0E3C", width: 2 },
      { a: 16, b: 17, color: "#FF0E3C", width: 2.5 },
      { a: 16, b: 18, color: "#E2E8F0", width: 1.5 },
      { a: 17, b: 19, color: "#E2E8F0", width: 1.5 },
      { a: 18, b: 19, color: "#FF0E3C", width: 2.5 },
      
      // Sidepods / Radiators
      { a: 5, b: 26, color: "#E2E8F0", width: 1 },
      { a: 6, b: 27, color: "#E2E8F0", width: 1 },
      { a: 26, b: 28, color: "#FF0E3C", width: 1.5 },
      { a: 27, b: 29, color: "#FF0E3C", width: 1.5 },
      { a: 28, b: 9, color: "#E2E8F0", width: 1 },
      { a: 29, b: 10, color: "#E2E8F0", width: 1 },
      
      // Suspension links - Front
      { a: 1, b: 22, color: "#555555", width: 1.2 },
      { a: 3, b: 22, color: "#555555", width: 1.2 },
      { a: 2, b: 23, color: "#555555", width: 1.2 },
      { a: 4, b: 23, color: "#555555", width: 1.2 },
      
      // Suspension links - Rear
      { a: 7, b: 24, color: "#555555", width: 1.2 },
      { a: 9, b: 24, color: "#555555", width: 1.2 },
      { a: 8, b: 25, color: "#555555", width: 1.2 },
      { a: 10, b: 25, color: "#555555", width: 1.2 },
    ];

    // Helper function to project 3D points to 2D
    const project = (point: Point3D, w: number, h: number, rotX: number, rotY: number) => {
      // Rotate around Y axis
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      let x1 = point.x * cosY - point.z * sinY;
      let z1 = point.x * sinY + point.z * cosY;

      // Rotate around X axis
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      let y2 = point.y * cosX - z1 * sinX;
      let z2 = point.y * sinX + z1 * cosX;

      // Perspective Projection
      const fov = 450; // Camera distance / lens
      const scale = fov / (fov + z2);
      const projX = x1 * scale + w / 2;
      const projY = y2 * scale + h / 2;

      return { x: projX, y: projY, scale, depth: z2 };
    };

    // Render wheel mesh locally
    const drawWheel = (wheelCenter: Point3D, w: number, h: number, rotX: number, rotY: number, radius = 32, thickness = 22) => {
      // Draw a 3D looking wheel centered at wheelCenter
      const spokes = 8;
      const ringPointsFront: Point3D[] = [];
      const ringPointsBack: Point3D[] = [];
      
      for (let s = 0; s < spokes; s++) {
        const theta = (s * Math.PI * 2) / spokes;
        ringPointsFront.push({
          x: wheelCenter.x + radius * Math.cos(theta),
          y: wheelCenter.y + radius * Math.sin(theta),
          z: wheelCenter.z - thickness / 2,
        });
        ringPointsBack.push({
          x: wheelCenter.x + radius * Math.cos(theta),
          y: wheelCenter.y + radius * Math.sin(theta),
          z: wheelCenter.z + thickness / 2,
        });
      }

      // Project all wheel points
      const projFront = ringPointsFront.map(p => project(p, w, h, rotX, rotY));
      const projBack = ringPointsBack.map(p => project(p, w, h, rotX, rotY));
      const projCenter = project(wheelCenter, w, h, rotX, rotY);

      // Draw tire tread outlines
      ctx.beginPath();
      ctx.strokeStyle = "rgba(226, 232, 240, 0.15)";
      ctx.lineWidth = 1;
      for (let i = 0; i < spokes; i++) {
        const next = (i + 1) % spokes;
        ctx.moveTo(projFront[i].x, projFront[i].y);
        ctx.lineTo(projFront[next].x, projFront[next].y);
        
        ctx.moveTo(projBack[i].x, projBack[i].y);
        ctx.lineTo(projBack[next].x, projBack[next].y);

        // Connect front and back rims
        ctx.moveTo(projFront[i].x, projFront[i].y);
        ctx.lineTo(projBack[i].x, projBack[i].y);
      }
      ctx.stroke();

      // Draw rim hub and spokes
      ctx.beginPath();
      ctx.strokeStyle = "rgba(255, 14, 60, 0.4)";
      ctx.lineWidth = 1.5;
      for (let i = 0; i < spokes; i += 2) {
        ctx.moveTo(projCenter.x, projCenter.y);
        ctx.lineTo(projFront[i].x, projFront[i].y);
      }
      ctx.stroke();
    };

    const resizeCanvas = () => {
      const container = containerRef.current;
      if (!container) return;
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Track mouse dragging inside the canvas
    const handleMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const deltaX = e.clientX - previousMousePosition.current.x;
      const deltaY = e.clientY - previousMousePosition.current.y;

      localAngleY += deltaX * 0.007;
      localAngleX += deltaY * 0.007;

      setAngleY(localAngleY);
      setAngleX(localAngleX);

      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    canvas.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    // Touch support for mobile
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      isDragging.current = true;
      previousMousePosition.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging.current || e.touches.length !== 1) return;
      const deltaX = e.touches[0].clientX - previousMousePosition.current.x;
      const deltaY = e.touches[0].clientY - previousMousePosition.current.y;

      localAngleY += deltaX * 0.007;
      localAngleX += deltaY * 0.007;

      setAngleY(localAngleY);
      setAngleX(localAngleX);

      previousMousePosition.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    canvas.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchend", handleMouseUp);

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      // Slowly rotate automatically if user is not actively dragging
      if (!isDragging.current) {
        localAngleY += 0.003;
        setAngleY(localAngleY);
      }

      // Draw Wind Tunnel Particle CFD streams
      ctx.lineWidth = 1;
      particles.forEach((p) => {
        p.x += p.speed;
        if (p.x > 350) {
          p.x = -450;
          p.y = -100 + Math.random() * 200;
          p.z = -150 + Math.random() * 300;
        }

        // Project particle path start and end
        const pStart = project(p, w, h, localAngleX, localAngleY);
        const pEnd = project({ x: p.x - p.len, y: p.y, z: p.z }, w, h, localAngleX, localAngleY);

        if (pStart.scale > 0 && pEnd.scale > 0) {
          // CFD color: Electric Cyan or Red depending on altitude
          const grad = ctx.createLinearGradient(pEnd.x, pEnd.y, pStart.x, pStart.y);
          grad.addColorStop(0, "transparent");
          grad.addColorStop(0.5, "rgba(255, 14, 60, 0.08)");
          grad.addColorStop(1, "rgba(255, 14, 60, 0.4)");
          
          ctx.beginPath();
          ctx.strokeStyle = grad;
          ctx.moveTo(pEnd.x, pEnd.y);
          ctx.lineTo(pStart.x, pStart.y);
          ctx.stroke();
        }
      });

      // Project all racecar mesh coordinates to 2D
      const projected = points.map((p) => project(p, w, h, localAngleX, localAngleY));

      // Draw all car wireframe edges
      // Sort edges based on average depth (Z-buffer style) to look correct
      const sortedEdges = edges.map((e, index) => {
        const depthA = projected[e.a].depth;
        const depthB = projected[e.b].depth;
        return { edge: e, avgDepth: (depthA + depthB) / 2 };
      }).sort((a, b) => b.avgDepth - a.avgDepth);

      sortedEdges.forEach(({ edge }) => {
        const pA = projected[edge.a];
        const pB = projected[edge.b];

        if (pA.scale > 0 && pB.scale > 0) {
          ctx.beginPath();
          ctx.strokeStyle = edge.color;
          ctx.lineWidth = edge.width * ((pA.scale + pB.scale) / 2);
          ctx.moveTo(pA.x, pA.y);
          ctx.lineTo(pB.x, pB.y);
          ctx.stroke();
        }
      });

      // Draw 3D Wheels
      drawWheel(points[22], w, h, localAngleX, localAngleY, 34, 24); // Front Left
      drawWheel(points[23], w, h, localAngleX, localAngleY, 34, 24); // Front Right
      drawWheel(points[24], w, h, localAngleX, localAngleY, 36, 28); // Rear Left
      drawWheel(points[25], w, h, localAngleX, localAngleY, 36, 28); // Rear Right

      // Draw ground speed grid beneath the car (Grid simulation)
      ctx.strokeStyle = "rgba(255, 14, 60, 0.04)";
      ctx.lineWidth = 1;
      const groundZ = 60;
      for (let zGrid = -250; zGrid <= 250; zGrid += 50) {
        ctx.beginPath();
        const p1 = project({ x: -300, y: groundZ, z: zGrid }, w, h, localAngleX, localAngleY);
        const p2 = project({ x: 300, y: groundZ, z: zGrid }, w, h, localAngleX, localAngleY);
        if (p1.scale > 0 && p2.scale > 0) {
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
        }
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      canvas.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full relative select-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing block"
      />
      
      {/* HUD Telemetry Stats overlay in hero wireframe */}
      <div className="absolute top-6 left-6 font-mono text-[10px] space-y-2 text-zinc-400 border border-brand-red/10 p-4 bg-brand-black/80 backdrop-blur-md hud-corners z-10 w-[200px]">
        <div className="flex justify-between items-center text-brand-red font-semibold pb-1 border-b border-zinc-800">
          <span>SYSTEM DIAGNOSTIC</span>
          <span className="animate-pulse">● LIVE</span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between">
            <span>CHASSIS TYPE:</span>
            <span className="text-white">SR-26 MONO</span>
          </div>
          <div className="flex justify-between">
            <span>AERO STABILITY:</span>
            <span className="text-emerald-400">98.4%</span>
          </div>
          <div className="flex justify-between">
            <span>DRAG COEFFICIENT:</span>
            <span className="text-white">0.38 Cd</span>
          </div>
          <div className="flex justify-between">
            <span>DOWNFORCE:</span>
            <span className="text-white">{telemetry.downforce} N</span>
          </div>
        </div>
        <div className="pt-2">
          <div className="hud-label text-[8px] text-zinc-500 mb-1">FRONT WING ANGLE</div>
          <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-brand-red w-[72%]" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 right-6 font-mono text-[10px] space-y-2 text-zinc-400 border border-brand-red/10 p-4 bg-brand-black/80 backdrop-blur-md hud-corners z-10 w-[200px]">
        <div className="flex justify-between items-center text-brand-red font-semibold pb-1 border-b border-zinc-800">
          <span>TELEMETRY METRICS</span>
          <span>VIT CHENNAI</span>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between">
            <span>SPEED:</span>
            <span className="text-white font-bold">{telemetry.speed} KM/H</span>
          </div>
          <div className="flex justify-between">
            <span>RPM:</span>
            <span className="text-white">{telemetry.rpm.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>BATTERY TEMP:</span>
            <span className="text-white">{telemetry.temp}°C</span>
          </div>
          <div className="flex justify-between">
            <span>MOTOR TORQUE:</span>
            <span className="text-emerald-400">140 Nm</span>
          </div>
        </div>
        <div className="pt-2">
          <div className="hud-label text-[8px] text-zinc-500 mb-1">INVERTER CHARGE</div>
          <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-brand-red w-[88%] animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
