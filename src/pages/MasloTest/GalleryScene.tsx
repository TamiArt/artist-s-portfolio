import { useEffect, useMemo, useRef } from "react";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ArtworkFrame } from "./components/ArtworkFrame";
import riverHouse from "../../assets/river_house_framed.jpg";
import winterChurch from "../../assets/winter_church_framed.jpg";
import mysteriousWoman from "../../assets/theMusteriousWoman.jpg";
import bottles from "../../assets/bottles.jpg";
import autumnCoffee from "../../assets/autumn_coffee.jpg";

type LampProps = {
  lampPosition: [number, number, number];
  targetPosition: [number, number, number];
  intensity?: number;
  angle?: number;
  distance?: number;
};

type PaintingConfig = {
  id: string;
  position: [number, number, number];
  rotationY: number;
  size: [number, number];
  textureUrl: string;
  lampPosition: [number, number, number];
};

const paintings: PaintingConfig[] = [
  {
    id: "left-front",
    position: [-4.55, 2.1, -4.8],
    rotationY: 0.42,
    size: [2.25, 2.25],
    textureUrl: mysteriousWoman,
    lampPosition: [-4.25, 5.2, -4.5],
  },
  {
    id: "right-front",
    position: [4.55, 2.1, -4.8],
    rotationY: -0.42,
    size: [2.25, 2.25],
    textureUrl: winterChurch,
    lampPosition: [4.25, 5.2, -4.5],
  },
  {
    id: "center-back",
    position: [0, 2.1, -11],
    rotationY: 0,
    size: [1.75, 1.95],
    textureUrl: riverHouse,
    lampPosition: [0, 4.95, -10.7],
  },
  {
    id: "left-back",
    position: [-2.5, 2.02, -9.6],
    rotationY: 0.18,
    size: [1.15, 1.55],
    textureUrl: autumnCoffee,
    lampPosition: [-2.45, 4.75, -9.35],
  },
  {
    id: "right-back",
    position: [2.65, 1.98, -9.55],
    rotationY: -0.16,
    size: [1.15, 1.15],
    textureUrl: bottles,
    lampPosition: [2.6, 4.7, -9.3],
  },
];

function HangingLamp({
  lampPosition,
  targetPosition,
  intensity = 5.6,
  angle = 0.34,
  distance = 12,
}: LampProps) {
  const lightRef = useRef<THREE.SpotLight>(null);
  const target = useMemo(() => new THREE.Object3D(), []);
  const cableTop = 6.1;
  const cableHeight = cableTop - lampPosition[1];

  useEffect(() => {
    if (!lightRef.current) {
      return;
    }

    target.position.set(targetPosition[0], targetPosition[1], targetPosition[2]);
    lightRef.current.target = target;
    target.updateMatrixWorld();
  }, [target, targetPosition]);

  return (
    <group>
      <primitive object={target} />
      <mesh position={[lampPosition[0], lampPosition[1] + cableHeight / 2, lampPosition[2]]}>
        <cylinderGeometry args={[0.012, 0.012, cableHeight, 8]} />
        <meshStandardMaterial color="#242424" roughness={0.9} />
      </mesh>
      <mesh position={lampPosition} castShadow>
        <cylinderGeometry args={[0.16, 0.24, 0.28, 18]} />
        <meshStandardMaterial color="#1f1d1b" roughness={0.6} metalness={0.18} />
      </mesh>
      <mesh position={[lampPosition[0], lampPosition[1] - 0.16, lampPosition[2]]}>
        <sphereGeometry args={[0.09, 18, 18]} />
        <meshStandardMaterial color="#ffd8a2" emissive="#ffd8a2" emissiveIntensity={2.6} toneMapped={false} />
      </mesh>
      <spotLight
        ref={lightRef}
        position={[lampPosition[0], lampPosition[1] - 0.05, lampPosition[2]]}
        angle={angle}
        intensity={intensity}
        color="#ffd4ab"
        penumbra={0.95}
        distance={distance}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.00015}
      />
    </group>
  );
}

function Bench({
  position,
  rotationY = 0,
  width,
}: {
  position: [number, number, number];
  rotationY?: number;
  width: number;
}) {
  return (
    <mesh position={position} rotation={[0, rotationY, 0]} receiveShadow castShadow>
      <capsuleGeometry args={[0.44, width, 10, 18]} />
      <meshStandardMaterial color="#7d766d" roughness={0.95} />
    </mesh>
  );
}

function CaveSection({
  position,
  radius,
  length,
  thetaStart = 0.18,
  thetaLength = Math.PI - 0.36,
}: {
  position: [number, number, number];
  radius: number;
  length: number;
  thetaStart?: number;
  thetaLength?: number;
}) {
  return (
    <mesh position={position} rotation={[Math.PI / 2, 0, 0]} receiveShadow castShadow>
      <cylinderGeometry args={[radius, radius, length, 96, 1, true, thetaStart, thetaLength]} />
      <meshStandardMaterial color="#5f5d58" roughness={0.98} side={THREE.BackSide} />
    </mesh>
  );
}

function PaintingInstallation({ painting }: { painting: PaintingConfig }) {
  return (
    <group>
      <ArtworkFrame
        position={painting.position}
        rotationY={painting.rotationY}
        size={painting.size}
        textureUrl={painting.textureUrl}
      />
      <HangingLamp lampPosition={painting.lampPosition} targetPosition={painting.position} />
    </group>
  );
}

export function GalleryScene() {
  const floorTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      const gradient = ctx.createLinearGradient(0, 0, 512, 512);
      gradient.addColorStop(0, "#66615b");
      gradient.addColorStop(1, "#4a4642");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 512, 512);

      for (let i = 0; i < 1800; i += 1) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const alpha = 0.03 + Math.random() * 0.06;
        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(5, 7);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  }, []);

  useEffect(() => {
    return () => {
      floorTexture.dispose();
    };
  }, [floorTexture]);

  return (
    <>
      <color attach="background" args={["#615951"]} />
      <fog attach="fog" args={["#6c645b", 13, 30]} />

      <ambientLight intensity={0.95} color="#e4d8ca" />
      <hemisphereLight intensity={0.7} color="#efe2d1" groundColor="#6d6459" />
      <pointLight position={[0, 5.8, 1]} intensity={2.6} distance={24} color="#ffe0bf" />
      <pointLight position={[0, 3.5, -8]} intensity={1.6} distance={18} color="#f8ddbf" />
      <pointLight position={[0, 6.6, -10.5]} intensity={1.25} distance={16} color="#fff2d6" />

      <mesh position={[-7.1, 2.6, -5.8]} rotation={[0, 0.34, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.6, 6.4, 18]} />
        <meshStandardMaterial color="#71675e" roughness={0.98} />
      </mesh>
      <mesh position={[7.1, 2.6, -5.8]} rotation={[0, -0.34, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.6, 6.4, 18]} />
        <meshStandardMaterial color="#71675e" roughness={0.98} />
      </mesh>

      <CaveSection position={[0, 2.4, -5.2]} radius={7.3} length={16} />
      <CaveSection position={[0, 2.45, -11.3]} radius={4.1} length={5.4} thetaStart={0.12} thetaLength={Math.PI - 0.24} />
      <CaveSection position={[-2.7, 2.15, -9.4]} radius={2.2} length={2.7} thetaStart={0.2} thetaLength={Math.PI - 0.4} />
      <CaveSection position={[2.7, 2.1, -9.4]} radius={2.1} length={2.5} thetaStart={0.2} thetaLength={Math.PI - 0.4} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -6.6]} receiveShadow>
        <planeGeometry args={[15, 22]} />
        <meshStandardMaterial color="#746b61" roughness={0.94} map={floorTexture} />
      </mesh>

      <Bench position={[-5.45, 0.62, -4.7]} rotationY={0.42} width={2.35} />
      <Bench position={[5.45, 0.62, -4.7]} rotationY={-0.42} width={2.35} />
      <Bench position={[0, 0.58, -11.6]} width={1.8} />

      <mesh position={[0, 2.35, -7.75]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <torusGeometry args={[2.45, 0.44, 28, 90]} />
        <meshStandardMaterial color="#70675f" roughness={0.96} />
      </mesh>

      {paintings.map((painting) => (
        <PaintingInstallation key={painting.id} painting={painting} />
      ))}

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minAzimuthAngle={-0.18}
        maxAzimuthAngle={0.18}
        minPolarAngle={Math.PI / 2.18}
        maxPolarAngle={Math.PI / 2.02}
        target={[0, 2.05, -8.1]}
      />
    </>
  );
}
