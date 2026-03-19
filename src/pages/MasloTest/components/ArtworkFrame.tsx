import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type ArtworkFrameProps = {
  position: [number, number, number];
  rotationY: number;
  size: [number, number];
  textureUrl: string;
};

export function ArtworkFrame({
  position,
  rotationY,
  size,
  textureUrl,
}: ArtworkFrameProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const tempScale = useMemo(() => new THREE.Vector3(1, 1, 1), []);
  const loadedTextureRef = useRef<THREE.Texture | null>(null);

  const fallbackTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, "#8b735f");
      gradient.addColorStop(1, "#5b4c40");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "rgba(255, 236, 210, 0.22)";
      ctx.lineWidth = 3;
      for (let i = 0; i < 12; i += 1) {
        const y = 28 + i * 40;
        ctx.beginPath();
        ctx.moveTo(30, y);
        ctx.bezierCurveTo(160, y + 14, 350, y - 18, 482, y + 8);
        ctx.stroke();
      }
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return texture;
  }, []);
  const [texture, setTexture] = useState<THREE.Texture>(fallbackTexture);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let canceled = false;

    loader.load(
      textureUrl,
      (loaded) => {
        if (canceled) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loadedTextureRef.current?.dispose();
        loadedTextureRef.current = loaded;
        setTexture(loaded);
      },
      undefined,
      () => {
        if (!canceled) {
          setTexture(fallbackTexture);
        }
      },
    );

    return () => {
      canceled = true;
    };
  }, [textureUrl, fallbackTexture]);

  useEffect(() => {
    return () => {
      loadedTextureRef.current?.dispose();
      fallbackTexture.dispose();
    };
  }, [fallbackTexture]);

  useFrame(() => {
    const group = groupRef.current;
    if (!group) {
      return;
    }

    const targetScale = hovered ? 1.03 : 1;
    tempScale.set(targetScale, targetScale, targetScale);
    group.scale.lerp(tempScale, 0.1);

    const targetTiltX = hovered ? -pointer.y * 0.08 : 0;
    const targetTiltZ = hovered ? pointer.x * 0.08 : 0;
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetTiltX, 0.12);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, targetTiltZ, 0.12);
  });

  return (
    <group ref={groupRef} position={position} rotation={[0, rotationY, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[size[0] + 0.24, size[1] + 0.24, 0.1]} />
        <meshStandardMaterial color="#7a6452" roughness={0.5} metalness={0.08} />
      </mesh>
      <mesh
        castShadow
        receiveShadow
        position={[0, 0, 0.085]}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => {
          setHovered(false);
          setPointer({ x: 0, y: 0 });
        }}
        onPointerMove={(event) => {
          const u = event.uv?.x;
          const v = event.uv?.y;
          setPointer({
            x: u != null ? u * 2 - 1 : 0,
            y: v != null ? v * 2 - 1 : 0,
          });
        }}
      >
        <planeGeometry args={size} />
        <meshStandardMaterial
          map={texture}
          roughness={0.32}
          metalness={0.01}
          emissive="#ffffff"
          emissiveIntensity={0.08}
        />
      </mesh>
    </group>
  );
}
