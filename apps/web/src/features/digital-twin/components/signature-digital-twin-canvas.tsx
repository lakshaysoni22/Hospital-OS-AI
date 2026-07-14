"use client";

import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { ThreeEvent } from "@react-three/fiber";
import { Float, Html, Line, PerspectiveCamera, Sparkles } from "@react-three/drei";
import { memo, Suspense, useMemo, useRef, useState } from "react";
import {
  AdditiveBlending,
  CatmullRomCurve3,
  Color,
  MeshBasicMaterial,
  Vector3
} from "three";
import type { Group, Mesh } from "three";

type DepartmentState = "idle" | "healthy" | "busy" | "critical";
type DepartmentId = "main" | "emergency" | "icu" | "ot" | "opd" | "lab" | "radiology";

interface Department {
  readonly id: DepartmentId;
  readonly name: string;
  readonly shortName: string;
  readonly state: DepartmentState;
  readonly position: readonly [number, number, number];
  readonly size: readonly [number, number, number];
  readonly floors: number;
  readonly occupancy: string;
  readonly doctors: string;
  readonly patients: string;
  readonly risk: string;
  readonly recommendation: string;
}

interface SignatureDigitalTwinCanvasProps {
  readonly active?: boolean;
  readonly className?: string;
  readonly reducedMotion?: boolean;
  readonly variant?: "hero" | "page";
}

const stateColors = {
  busy: "#f59e0b",
  critical: "#fb7185",
  healthy: "#34d399",
  idle: "#38bdf8"
} satisfies Record<DepartmentState, string>;

const departments = [
  {
    id: "main",
    name: "Main Hospital",
    shortName: "MAIN",
    state: "healthy",
    position: [0, 0, 0],
    size: [2.7, 1.4, 1.45],
    floors: 8,
    occupancy: "84%",
    doctors: "64",
    patients: "312",
    risk: "Low",
    recommendation: "All departments synchronized"
  },
  {
    id: "emergency",
    name: "Emergency Wing",
    shortName: "ER",
    state: "critical",
    position: [-3.35, 0, 0.92],
    size: [1.55, 0.72, 1.18],
    floors: 3,
    occupancy: "88%",
    doctors: "18",
    patients: "62",
    risk: "High",
    recommendation: "Route two incoming ambulances to bay B"
  },
  {
    id: "icu",
    name: "ICU",
    shortName: "ICU",
    state: "busy",
    position: [2.95, 0, -0.62],
    size: [1.44, 1.02, 1.08],
    floors: 5,
    occupancy: "92%",
    doctors: "12",
    patients: "48",
    risk: "Low",
    recommendation: "Stable. Prepare 4 step-down candidates"
  },
  {
    id: "ot",
    name: "Operation Theatre",
    shortName: "OT",
    state: "healthy",
    position: [1.92, 0, 1.82],
    size: [1.68, 0.62, 1.02],
    floors: 2,
    occupancy: "76%",
    doctors: "22",
    patients: "9",
    risk: "Low",
    recommendation: "Next surgery starts in 24 minutes"
  },
  {
    id: "opd",
    name: "OPD",
    shortName: "OPD",
    state: "idle",
    position: [-1.82, 0, -1.88],
    size: [1.82, 0.58, 1.12],
    floors: 3,
    occupancy: "68%",
    doctors: "31",
    patients: "126",
    risk: "Low",
    recommendation: "Front desk load will peak at 11:30"
  },
  {
    id: "lab",
    name: "Laboratory",
    shortName: "LAB",
    state: "healthy",
    position: [0.42, 0, -2.62],
    size: [1.22, 0.54, 0.92],
    floors: 2,
    occupancy: "61%",
    doctors: "4",
    patients: "38",
    risk: "Low",
    recommendation: "Analyzer queue is within SLA"
  },
  {
    id: "radiology",
    name: "Radiology",
    shortName: "RAD",
    state: "busy",
    position: [2.62, 0, -2.18],
    size: [1.28, 0.6, 0.98],
    floors: 2,
    occupancy: "81%",
    doctors: "7",
    patients: "44",
    risk: "Medium",
    recommendation: "Prioritize stroke pathway CT slot"
  }
] as const satisfies readonly Department[];

const treePositions = [
  [-4.6, -2.6],
  [-4.25, -1.85],
  [-3.72, -2.72],
  [-2.52, 2.72],
  [-1.72, 2.9],
  [-0.75, 2.72],
  [3.85, 2.52],
  [4.48, 1.9],
  [4.82, -1.72],
  [4.25, -2.52],
  [0.95, 3.05],
  [-4.85, 0.18]
] as const;

const parkingRows = [
  [-4.2, -0.92],
  [-4.0, -1.23],
  [-3.78, -1.54],
  [-3.15, -0.92],
  [-2.94, -1.23],
  [-2.72, -1.54]
] as const;

export function SignatureDigitalTwinCanvas({
  active = true,
  className,
  reducedMotion = false,
  variant = "page"
}: SignatureDigitalTwinCanvasProps) {
  const [hoveredDepartment, setHoveredDepartment] = useState<Department | null>(null);
  const shellClassName = className
    ? `relative isolate overflow-hidden bg-slate-950 text-white ${className}`
    : "relative isolate h-full min-h-[620px] overflow-hidden rounded-[8px] bg-slate-950 text-white";

  return (
    <div className={shellClassName}>
      <Canvas
        aria-label="Live AI Digital Twin hospital campus"
        className="!absolute !inset-0 !h-full !w-full"
        dpr={[1, 1.55]}
        frameloop={active ? (reducedMotion ? "demand" : "always") : "never"}
        gl={{ alpha: false, antialias: true, powerPreference: "high-performance" }}
        performance={{ min: 0.65 }}
        shadows
        style={{ inset: 0, position: "absolute" }}
      >
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault fov={variant === "hero" ? 37 : 34} position={[6.7, 5.45, 7.1]} />
          <color args={["#020617"]} attach="background" />
          <fog attach="fog" args={["#06111f", 8.5, 18]} />
          <Lighting />
          <Environment />
          <CameraRig
            active={active}
            focus={hoveredDepartment}
            reducedMotion={reducedMotion}
            variant={variant}
          />
          <HospitalCampus
            active={active}
            hoveredDepartment={hoveredDepartment}
            reducedMotion={reducedMotion}
            setHoveredDepartment={setHoveredDepartment}
          />
          <Particles reducedMotion={reducedMotion} />
          {!reducedMotion ? (
            <EffectComposer multisampling={0}>
              <Bloom intensity={0.42} luminanceSmoothing={0.35} luminanceThreshold={0.28} mipmapBlur />
            </EffectComposer>
          ) : null}
        </Suspense>
      </Canvas>
      <InteractionManager hoveredDepartment={hoveredDepartment} />
    </div>
  );
}

function Lighting() {
  return (
    <>
      <ambientLight color="#9ccfff" intensity={0.46} />
      <hemisphereLight args={["#dbeafe", "#020617", 1.15]} />
      <directionalLight
        castShadow
        color="#e0f2fe"
        intensity={2.4}
        position={[-3.5, 7.2, 4.8]}
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight color="#38bdf8" intensity={22} position={[0, 3.2, 0]} />
      <pointLight color="#60a5fa" intensity={10} position={[4.5, 2.7, -2.4]} />
      <pointLight color="#f43f5e" intensity={3.8} position={[-4.2, 1.1, 1.2]} />
    </>
  );
}

function Environment() {
  const gridMaterial = useMemo(
    () =>
      new MeshBasicMaterial({
        color: "#164e63",
        opacity: 0.08,
        transparent: true
      }),
    []
  );

  return (
    <group>
      <mesh receiveShadow position={[0, -0.055, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[42, 42]} />
        <meshStandardMaterial color="#020817" metalness={0.32} roughness={0.68} />
      </mesh>
      <gridHelper args={[42, 84, "#155e75", "#0f172a"]} position={[0, -0.035, 0]} />
      <mesh position={[0, -0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.2, 5.22, 128]} />
        <primitive attach="material" object={gridMaterial} />
      </mesh>
    </group>
  );
}

function HospitalCampus({
  active,
  hoveredDepartment,
  reducedMotion,
  setHoveredDepartment
}: {
  readonly active: boolean;
  readonly hoveredDepartment: Department | null;
  readonly reducedMotion: boolean;
  readonly setHoveredDepartment: (department: Department | null) => void;
}) {
  return (
    <group rotation={[0, -0.28, 0]} scale={1.02}>
      <RoadSystem emergencyActive={hoveredDepartment?.id === "emergency"} reducedMotion={reducedMotion} />
      <Landscape />
      <ParkingLot />
      {departments.map((department) => (
        <DepartmentBuilding
          department={department}
          hovered={hoveredDepartment?.id === department.id}
          key={department.id}
          onHover={setHoveredDepartment}
          reducedMotion={reducedMotion}
        />
      ))}
      <Helipad reducedMotion={reducedMotion} />
      <ConnectionGraph active={active} hoveredDepartment={hoveredDepartment} reducedMotion={reducedMotion} />
      <AiCloudCore active={active} reducedMotion={reducedMotion} />
      <DroneSwarm active={active} reducedMotion={reducedMotion} />
    </group>
  );
}

function DepartmentBuilding({
  department,
  hovered,
  onHover,
  reducedMotion
}: {
  readonly department: Department;
  readonly hovered: boolean;
  readonly onHover: (department: Department | null) => void;
  readonly reducedMotion: boolean;
}) {
  const groupRef = useRef<Group>(null);
  const statusColor = stateColors[department.state];
  const emissive = useMemo(() => new Color(statusColor), [statusColor]);
  const baseHeight = department.size[1];

  useFrame((state) => {
    if (!groupRef.current) {
      return;
    }

    const targetScale = hovered ? 1.055 : 1;
    groupRef.current.scale.lerp(new Vector3(targetScale, targetScale, targetScale), 0.08);

    if (!reducedMotion) {
      groupRef.current.position.y =
        department.position[1] + Math.sin(state.clock.elapsedTime * 0.55 + department.position[0]) * 0.012;
    }
  });

  function handlePointerOver(event: ThreeEvent<PointerEvent>) {
    event.stopPropagation();
    onHover(department);
    document.body.style.cursor = "pointer";
  }

  function handlePointerOut(event: ThreeEvent<PointerEvent>) {
    event.stopPropagation();
    onHover(null);
    document.body.style.cursor = "";
  }

  return (
    <group
      onPointerOut={handlePointerOut}
      onPointerOver={handlePointerOver}
      position={department.position}
      ref={groupRef}
    >
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[Math.max(department.size[0], department.size[2]) * 0.62, Math.max(department.size[0], department.size[2]) * 0.7, 96]} />
        <meshBasicMaterial
          blending={AdditiveBlending}
          color={statusColor}
          opacity={hovered ? 0.38 : 0.13}
          transparent
        />
      </mesh>

      <HospitalBuilding department={department} emissive={emissive} hovered={hovered} />

      <mesh castShadow position={[0, baseHeight + 0.08, 0]}>
        <boxGeometry args={[department.size[0] * 0.58, 0.045, department.size[2] * 0.54]} />
        <meshStandardMaterial
          color="#dbeafe"
          emissive={statusColor}
          emissiveIntensity={hovered ? 0.38 : 0.12}
          metalness={0.6}
          roughness={0.22}
          transparent
          opacity={0.32}
        />
      </mesh>

      <TextLabel department={department} hovered={hovered} />

      {hovered ? <DepartmentHoverCard department={department} /> : null}
    </group>
  );
}

function HospitalBuilding({
  department,
  emissive,
  hovered
}: {
  readonly department: Department;
  readonly emissive: Color;
  readonly hovered: boolean;
}) {
  const [width, height, depth] = department.size;
  const towerHeight = department.id === "main" ? height * 1.42 : height;
  const glowIntensity = hovered ? 0.42 : 0.16;

  return (
    <group>
      <mesh castShadow receiveShadow position={[0, height / 2, 0]}>
        <boxGeometry args={[width, height, depth]} />
        <meshPhysicalMaterial
          color="#07111f"
          emissive={emissive}
          emissiveIntensity={glowIntensity}
          metalness={0.52}
          roughness={0.2}
          clearcoat={0.7}
          clearcoatRoughness={0.24}
          transparent
          opacity={0.9}
        />
      </mesh>

      {department.id === "main" ? (
        <mesh castShadow receiveShadow position={[width * 0.22, towerHeight / 2 + 0.22, -depth * 0.06]}>
          <boxGeometry args={[width * 0.42, towerHeight, depth * 0.72]} />
          <meshPhysicalMaterial
            color="#0b1728"
            emissive="#38bdf8"
            emissiveIntensity={hovered ? 0.34 : 0.12}
            metalness={0.62}
            roughness={0.18}
            transmission={0.08}
            transparent
            opacity={0.86}
          />
        </mesh>
      ) : null}

      <WindowSystem department={department} hovered={hovered} />
      <RoofDetails department={department} />
      <EntranceCanopy department={department} hovered={hovered} />
    </group>
  );
}

function WindowSystem({
  department,
  hovered
}: {
  readonly department: Department;
  readonly hovered: boolean;
}) {
  const rows = Array.from({ length: department.floors }, (_, index) => index);
  const statusColor = stateColors[department.state];
  const [width, height, depth] = department.size;

  return (
    <group>
      {rows.map((row) => {
        const y = 0.22 + (row / Math.max(1, department.floors - 1)) * (height * 0.66);

        return (
          <group key={`${department.id}-${row}`}>
            <mesh position={[0, y, depth / 2 + 0.012]}>
              <boxGeometry args={[width * 0.72, 0.035, 0.018]} />
              <meshBasicMaterial color={row % 2 === 0 ? "#bfdbfe" : statusColor} opacity={hovered ? 0.72 : 0.45} transparent />
            </mesh>
            <mesh position={[width / 2 + 0.012, y, 0]}>
              <boxGeometry args={[0.018, 0.035, depth * 0.62]} />
              <meshBasicMaterial color="#7dd3fc" opacity={hovered ? 0.55 : 0.28} transparent />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function RoofDetails({ department }: { readonly department: Department }) {
  const [width, height, depth] = department.size;

  return (
    <group position={[0, height + 0.06, 0]}>
      <mesh castShadow position={[-width * 0.24, 0, -depth * 0.12]}>
        <boxGeometry args={[width * 0.26, 0.08, depth * 0.18]} />
        <meshStandardMaterial color="#0f1f33" metalness={0.55} roughness={0.28} />
      </mesh>
      <mesh castShadow position={[width * 0.26, 0, depth * 0.12]}>
        <boxGeometry args={[width * 0.18, 0.06, depth * 0.24]} />
        <meshStandardMaterial color="#10243b" metalness={0.55} roughness={0.28} />
      </mesh>
      <mesh position={[width * 0.38, 0.14, -depth * 0.24]}>
        <cylinderGeometry args={[0.02, 0.02, 0.26, 12]} />
        <meshBasicMaterial color="#93c5fd" />
      </mesh>
    </group>
  );
}

function EntranceCanopy({
  department,
  hovered
}: {
  readonly department: Department;
  readonly hovered: boolean;
}) {
  const [width, , depth] = department.size;
  const statusColor = stateColors[department.state];

  return (
    <group position={[0, 0.22, depth / 2 + 0.2]}>
      <mesh castShadow>
        <boxGeometry args={[width * 0.42, 0.055, 0.32]} />
        <meshStandardMaterial
          color="#dbeafe"
          emissive={statusColor}
          emissiveIntensity={hovered ? 0.42 : 0.12}
          metalness={0.32}
          roughness={0.18}
          transparent
          opacity={0.34}
        />
      </mesh>
      <mesh position={[0, -0.11, 0.05]}>
        <boxGeometry args={[width * 0.24, 0.22, 0.035]} />
        <meshBasicMaterial color={statusColor} opacity={0.34} transparent />
      </mesh>
    </group>
  );
}

function TextLabel({
  department,
  hovered
}: {
  readonly department: Department;
  readonly hovered: boolean;
}) {
  const statusColor = stateColors[department.state];

  return (
    <Html center distanceFactor={9} position={[0, department.size[1] + 0.55, 0]}>
      <div
        className="select-none rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-white shadow-2xl backdrop-blur-xl"
        style={{
          background: hovered ? `${statusColor}22` : "rgba(15,23,42,0.58)",
          borderColor: hovered ? `${statusColor}88` : "rgba(255,255,255,0.12)"
        }}
      >
        {department.shortName}
      </div>
    </Html>
  );
}

function DepartmentHoverCard({ department }: { readonly department: Department }) {
  return (
    <Html distanceFactor={7.2} position={[0.25, department.size[1] + 1.05, 0.2]} transform>
      <div className="w-[220px] rounded-[8px] border border-white/15 bg-slate-950/76 p-4 text-white shadow-[0_24px_80px_rgba(2,6,23,0.7)] backdrop-blur-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100/60">
          {department.name}
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
          <Metric label="Occupancy" value={department.occupancy} />
          <Metric label="Doctors" value={department.doctors} />
          <Metric label="Patients" value={department.patients} />
          <Metric label="Risk" value={department.risk} />
        </div>
        <div className="mt-3 rounded-[6px] border border-cyan-200/15 bg-cyan-300/[0.07] p-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-100/50">
            AI Recommendation
          </p>
          <p className="mt-1 text-xs leading-5 text-cyan-50/80">{department.recommendation}</p>
        </div>
      </div>
    </Html>
  );
}

function Metric({ label, value }: { readonly label: string; readonly value: string }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-[0.14em] text-white/42">{label}</p>
      <p className="mt-1 text-base font-semibold text-white">{value}</p>
    </div>
  );
}

function RoadSystem({
  emergencyActive,
  reducedMotion
}: {
  readonly emergencyActive: boolean;
  readonly reducedMotion: boolean;
}) {
  const routePoints = useMemo(
    () => [
      new Vector3(-5.7, 0.035, 2.35),
      new Vector3(-4.55, 0.035, 2.28),
      new Vector3(-3.85, 0.035, 1.86),
      new Vector3(-3.35, 0.035, 1.42)
    ],
    []
  );

  return (
    <group>
      <RoadSegment position={[0, 0.005, 2.35]} rotation={0} size={[10.2, 0.78]} />
      <RoadSegment position={[-4.05, 0.007, 0.42]} rotation={Math.PI / 2} size={[4.2, 0.62]} />
      <RoadSegment position={[2.78, 0.006, 0.58]} rotation={Math.PI / 2} size={[3.4, 0.58]} />
      <RoadSegment position={[0, 0.008, -3.22]} rotation={0} size={[8.4, 0.52]} />
      <RoadMarkings />
      <Line
        color={emergencyActive ? "#fb7185" : "#38bdf8"}
        dashed={!emergencyActive}
        dashScale={2}
        lineWidth={emergencyActive ? 2.2 : 1.1}
        opacity={emergencyActive ? 0.85 : 0.22}
        points={routePoints}
        transparent
      />
      <AmbulanceVehicle active={emergencyActive} reducedMotion={reducedMotion} routePoints={routePoints} />
    </group>
  );
}

function RoadSegment({
  position,
  rotation,
  size
}: {
  readonly position: readonly [number, number, number];
  readonly rotation: number;
  readonly size: readonly [number, number];
}) {
  return (
    <mesh position={position} receiveShadow rotation={[-Math.PI / 2, 0, rotation]}>
      <planeGeometry args={size} />
      <meshStandardMaterial color="#07111f" metalness={0.45} roughness={0.5} />
    </mesh>
  );
}

function RoadMarkings() {
  const marks = Array.from({ length: 14 }, (_, index) => index);

  return (
    <group>
      {marks.map((mark) => (
        <mesh key={`main-${mark}`} position={[-4.8 + mark * 0.72, 0.026, 2.35]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.28, 0.018]} />
          <meshBasicMaterial color="#e0f2fe" opacity={0.36} transparent />
        </mesh>
      ))}
      {marks.slice(0, 6).map((mark) => (
        <mesh key={`service-${mark}`} position={[2.78, 0.028, -0.8 + mark * 0.52]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
          <planeGeometry args={[0.2, 0.016]} />
          <meshBasicMaterial color="#bae6fd" opacity={0.26} transparent />
        </mesh>
      ))}
    </group>
  );
}

function AmbulanceVehicle({
  active,
  reducedMotion,
  routePoints
}: {
  readonly active: boolean;
  readonly reducedMotion: boolean;
  readonly routePoints: readonly Vector3[];
}) {
  const groupRef = useRef<Group>(null);
  const curve = useMemo(() => new CatmullRomCurve3([...routePoints]), [routePoints]);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) {
      return;
    }

    const progress = active ? (state.clock.elapsedTime * 0.12) % 1 : 0.22;
    const point = curve.getPointAt(progress);
    const tangent = curve.getTangentAt(progress);
    groupRef.current.position.lerp(point, 0.18);
    groupRef.current.rotation.y = Math.atan2(tangent.x, tangent.z);
  });

  return (
    <group ref={groupRef} position={routePoints[1]!}>
      <mesh castShadow position={[0, 0.09, 0]}>
        <boxGeometry args={[0.34, 0.18, 0.62]} />
        <meshStandardMaterial color="#e2e8f0" emissive={active ? "#fb7185" : "#38bdf8"} emissiveIntensity={active ? 0.28 : 0.08} />
      </mesh>
      <mesh position={[0, 0.21, 0.02]}>
        <boxGeometry args={[0.22, 0.05, 0.24]} />
        <meshBasicMaterial color={active ? "#fb7185" : "#38bdf8"} />
      </mesh>
      <mesh position={[0.13, 0.1, 0.34]}>
        <boxGeometry args={[0.035, 0.035, 0.035]} />
        <meshBasicMaterial color="#fef2f2" />
      </mesh>
      <mesh position={[-0.13, 0.1, 0.34]}>
        <boxGeometry args={[0.035, 0.035, 0.035]} />
        <meshBasicMaterial color="#fef2f2" />
      </mesh>
    </group>
  );
}

function Landscape() {
  return (
    <group>
      <mesh position={[0.35, 0, 0.24]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8.6, 5.1]} />
        <meshStandardMaterial color="#06131f" metalness={0.22} roughness={0.7} />
      </mesh>
      {treePositions.map(([x, z], index) => (
        <Tree key={`${x}-${z}-${index}`} position={[x, 0, z]} />
      ))}
    </group>
  );
}

function Tree({ position }: { readonly position: readonly [number, number, number] }) {
  return (
    <group position={position}>
      <mesh castShadow position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.025, 0.035, 0.24, 8]} />
        <meshStandardMaterial color="#1f2937" roughness={0.75} />
      </mesh>
      <mesh castShadow position={[0, 0.34, 0]}>
        <sphereGeometry args={[0.14, 12, 12]} />
        <meshStandardMaterial color="#0f5132" emissive="#34d399" emissiveIntensity={0.04} roughness={0.65} />
      </mesh>
    </group>
  );
}

function ParkingLot() {
  return (
    <group>
      <mesh position={[-3.55, 0.018, -1.22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.95, 1.18]} />
        <meshStandardMaterial color="#08121e" metalness={0.38} roughness={0.58} />
      </mesh>
      {parkingRows.map(([x, z], index) => (
        <mesh castShadow key={`${x}-${z}`} position={[x, 0.06, z]} rotation={[0, index % 2 ? 0.06 : -0.06, 0]}>
          <boxGeometry args={[0.28, 0.09, 0.16]} />
          <meshStandardMaterial color={index % 3 === 0 ? "#94a3b8" : "#1e293b"} metalness={0.45} roughness={0.28} />
        </mesh>
      ))}
    </group>
  );
}

function Helipad({ reducedMotion }: { readonly reducedMotion: boolean }) {
  const beaconRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!beaconRef.current || reducedMotion) {
      return;
    }

    const pulse = (Math.sin(state.clock.elapsedTime * 3.2) + 1) / 2;
    beaconRef.current.scale.setScalar(0.85 + pulse * 0.34);
  });

  return (
    <group position={[3.55, 0.045, 1.62]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.48, 0.48, 0.035, 64]} />
        <meshStandardMaterial color="#06111f" emissive="#38bdf8" emissiveIntensity={0.08} metalness={0.42} roughness={0.38} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.36, 0.39, 64]} />
        <meshBasicMaterial color="#bae6fd" opacity={0.72} transparent />
      </mesh>
      <mesh position={[-0.08, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 0.44]} />
        <meshBasicMaterial color="#e0f2fe" opacity={0.82} transparent />
      </mesh>
      <mesh position={[0.08, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 0.44]} />
        <meshBasicMaterial color="#e0f2fe" opacity={0.82} transparent />
      </mesh>
      <mesh position={[0, 0.032, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]}>
        <planeGeometry args={[0.08, 0.34]} />
        <meshBasicMaterial color="#e0f2fe" opacity={0.82} transparent />
      </mesh>
      <mesh ref={beaconRef} position={[0.42, 0.12, 0.42]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>
    </group>
  );
}

function ConnectionGraph({
  active,
  hoveredDepartment,
  reducedMotion
}: {
  readonly active: boolean;
  readonly hoveredDepartment: Department | null;
  readonly reducedMotion: boolean;
}) {
  const packetRef = useRef<Group>(null);
  const pointsByDepartment = useMemo(
    () =>
      departments.map((department) => ({
        department,
        points: [
          new Vector3(0, 2.95, 0),
          new Vector3(department.position[0] * 0.46, 2.35, department.position[2] * 0.46),
          new Vector3(department.position[0], department.size[1] + 0.28, department.position[2])
        ]
      })),
    []
  );

  useFrame((state) => {
    if (!packetRef.current || !active || reducedMotion) {
      return;
    }

    packetRef.current.children.forEach((child, index) => {
      const department = departments[index % departments.length]!;
      const curve = new CatmullRomCurve3([
        new Vector3(0, 2.95, 0),
        new Vector3(department.position[0] * 0.46, 2.35, department.position[2] * 0.46),
        new Vector3(department.position[0], department.size[1] + 0.28, department.position[2])
      ]);
      const progress = (state.clock.elapsedTime * 0.08 + index * 0.16) % 1;
      child.position.copy(curve.getPointAt(progress));
    });
  });

  return (
    <group>
      {pointsByDepartment.map(({ department, points }) => {
        const highlighted = hoveredDepartment?.id === department.id;

        return (
          <Line
            color={highlighted ? stateColors[department.state] : "#67e8f9"}
            key={department.id}
            lineWidth={highlighted ? 1.8 : 0.78}
            opacity={highlighted ? 0.78 : 0.22}
            points={points}
            transparent
          />
        );
      })}
      <group ref={packetRef}>
        {departments.map((department) => (
          <mesh key={department.id}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshBasicMaterial color={stateColors[department.state]} />
          </mesh>
        ))}
      </group>
      <TelemetryNodes reducedMotion={reducedMotion} />
    </group>
  );
}

function TelemetryNodes({ reducedMotion }: { readonly reducedMotion: boolean }) {
  const nodes = useMemo(
    () =>
      departments.map((department, index) => ({
        color: stateColors[department.state],
        key: department.id,
        position: [
          department.position[0] * 0.74,
          2.08 + (index % 3) * 0.18,
          department.position[2] * 0.74
        ] as const
      })),
    []
  );

  return (
    <group>
      {nodes.map((node, index) => (
        <Float floatIntensity={reducedMotion ? 0 : 0.16} key={node.key} speed={1.4 + index * 0.08}>
          <mesh position={node.position}>
            <sphereGeometry args={[0.07, 18, 18]} />
            <meshBasicMaterial color={node.color} transparent opacity={0.9} />
          </mesh>
          <mesh position={node.position}>
            <ringGeometry args={[0.12, 0.13, 32]} />
            <meshBasicMaterial color={node.color} opacity={0.28} transparent />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function AiCloudCore({
  active,
  reducedMotion
}: {
  readonly active: boolean;
  readonly reducedMotion: boolean;
}) {
  const coreRef = useRef<Group>(null);
  const scanRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!active || reducedMotion) {
      return;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = state.clock.elapsedTime * 0.18;
      coreRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.32) * 0.08;
    }

    if (scanRef.current) {
      const scale = 1 + ((state.clock.elapsedTime * 0.18) % 1) * 7.5;
      scanRef.current.scale.set(scale, scale, scale);
      const material = scanRef.current.material;
      if (material instanceof MeshBasicMaterial) {
        material.opacity = Math.max(0, 0.22 - scale * 0.022);
      }
    }
  });

  return (
    <group>
      <Float floatIntensity={reducedMotion ? 0 : 0.18} speed={1.4}>
        <group position={[0, 2.95, 0]} ref={coreRef}>
          <mesh>
            <sphereGeometry args={[0.2, 32, 32]} />
            <meshBasicMaterial color="#e0f2fe" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.52, 0.006, 12, 96]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
          <mesh rotation={[0.9, 0.25, 0.5]}>
            <torusGeometry args={[0.78, 0.005, 12, 96]} />
            <meshBasicMaterial color="#93c5fd" />
          </mesh>
          <mesh rotation={[0.2, 1.04, 0.78]}>
            <torusGeometry args={[1.08, 0.004, 12, 96]} />
            <meshBasicMaterial color="#67e8f9" transparent opacity={0.72} />
          </mesh>
        </group>
      </Float>
      <mesh ref={scanRef} position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.62, 0.66, 128]} />
        <meshBasicMaterial blending={AdditiveBlending} color="#38bdf8" opacity={0.18} transparent />
      </mesh>
      <Line
        color="#bae6fd"
        lineWidth={0.9}
        opacity={0.28}
        points={[
          new Vector3(0, 2.95, 0),
          new Vector3(0.85, 3.8, -0.82),
          new Vector3(1.8, 4.35, -1.2)
        ]}
        transparent
      />
      <mesh position={[1.92, 4.42, -1.26]}>
        <sphereGeometry args={[0.11, 20, 20]} />
        <meshBasicMaterial color="#bfdbfe" transparent opacity={0.86} />
      </mesh>
    </group>
  );
}

function DroneSwarm({
  active,
  reducedMotion
}: {
  readonly active: boolean;
  readonly reducedMotion: boolean;
}) {
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (!groupRef.current || !active || reducedMotion) {
      return;
    }

    groupRef.current.rotation.y = state.clock.elapsedTime * 0.12;
  });

  return (
    <group ref={groupRef} position={[0, 1.65, 0]}>
      {[0, 1, 2].map((drone) => (
        <group key={drone} position={[Math.cos(drone * 2.1) * 3.2, 0.55 + drone * 0.12, Math.sin(drone * 2.1) * 2.35]}>
          <mesh>
            <boxGeometry args={[0.16, 0.035, 0.08]} />
            <meshBasicMaterial color="#bae6fd" />
          </mesh>
          <mesh position={[0.13, 0, 0]}>
            <boxGeometry args={[0.09, 0.012, 0.012]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
          <mesh position={[-0.13, 0, 0]}>
            <boxGeometry args={[0.09, 0.012, 0.012]} />
            <meshBasicMaterial color="#38bdf8" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Particles({ reducedMotion }: { readonly reducedMotion: boolean }) {
  return (
    <Sparkles
      color="#bae6fd"
      count={reducedMotion ? 42 : 120}
      noise={0.38}
      opacity={0.36}
      scale={[10, 5.4, 8.2]}
      size={1.25}
      speed={reducedMotion ? 0 : 0.2}
    />
  );
}

function CameraRig({
  active,
  focus,
  reducedMotion,
  variant
}: {
  readonly active: boolean;
  readonly focus: Department | null;
  readonly reducedMotion: boolean;
  readonly variant: "hero" | "page";
}) {
  const { camera } = useThree();
  const targetRef = useRef(new Vector3(0.1, 0.42, 0));

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    const focusTarget = focus
      ? new Vector3(focus.position[0], focus.size[1] * 0.58, focus.position[2])
      : new Vector3(0.1, 0.55, 0);
    targetRef.current.lerp(focusTarget, 0.045);

    if (active && !reducedMotion) {
      const orbit = variant === "hero" ? 0.45 : 0.65;
      const targetPosition = focus
        ? new Vector3(focus.position[0] + 4.2, 3.7, focus.position[2] + 4.3)
        : new Vector3(6.6 + Math.sin(elapsed * 0.055) * orbit, 5.25, 7.1 + Math.cos(elapsed * 0.055) * orbit);

      camera.position.lerp(targetPosition, focus ? 0.038 : 0.018);
    }

    camera.lookAt(targetRef.current);
  });

  return null;
}

function InteractionManager({ hoveredDepartment }: { readonly hoveredDepartment: Department | null }) {
  const status = hoveredDepartment ?? departments[0];

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <div className="absolute left-4 top-4 rounded-[8px] border border-white/10 bg-white/[0.07] px-4 py-3 text-white shadow-2xl backdrop-blur-2xl sm:left-5 sm:top-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-100/55">
          AI Health Score
        </p>
        <p className="mt-1 text-2xl font-semibold leading-none">98%</p>
      </div>
      <div className="absolute right-4 top-4 hidden rounded-[8px] border border-emerald-200/15 bg-emerald-300/[0.08] px-4 py-3 text-white shadow-2xl backdrop-blur-2xl sm:block">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-100/55">
          Hospital Sync
        </p>
        <p className="mt-1 text-sm font-semibold text-emerald-50">Online</p>
      </div>
      <div className="absolute bottom-4 left-4 right-4 grid gap-2 sm:left-auto sm:right-5 sm:w-[235px]">
        <div className="rounded-[8px] border border-white/10 bg-slate-950/58 p-4 text-white shadow-2xl backdrop-blur-2xl">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-100/55">
              {status.name}
            </p>
            <span
              className="size-2 rounded-full shadow-[0_0_18px_currentColor]"
              style={{ backgroundColor: stateColors[status.state], color: stateColors[status.state] }}
            />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <SmallPanel label="ICU" value={status.id === "icu" ? status.occupancy : "92%"} />
            <SmallPanel label="Emergency" value={status.id === "emergency" ? "12" : "Online"} />
            <SmallPanel label="AI Pulse" value="Stable" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SmallPanel({ label, value }: { readonly label: string; readonly value: string }) {
  return (
    <div className="rounded-[6px] border border-white/10 bg-white/[0.06] p-2">
      <p className="text-[9px] uppercase tracking-[0.14em] text-white/42">{label}</p>
      <p className="mt-1 text-xs font-semibold text-white">{value}</p>
    </div>
  );
}

export const MemoizedSignatureDigitalTwinCanvas = memo(SignatureDigitalTwinCanvas);
