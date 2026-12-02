import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * 3D scene. IMPORTANT: every animation is driven by useCurrentFrame()
 * (never by useFrame / clocks), so each frame renders deterministically.
 */
export const Scene3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();

  // Pop-in of the main object
  const scale = spring({ frame, fps, config: { damping: 12, mass: 0.8 } });

  // Continuous rotation
  const rotY = (frame / fps) * 0.8;
  const rotX = Math.sin(frame / 40) * 0.3;

  // Slow camera dolly
  const cameraZ = interpolate(frame, [0, durationInFrames], [7, 5], {
    extrapolateRight: "clamp",
  });

  // Orbiting spheres
  const orbiters = [0, 1, 2, 3, 4, 5];

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{ fov: 50, position: [0, 0, 7] }}
      style={{ background: "linear-gradient(160deg, #0f0c29, #302b63, #24243e)" }}
      onCreated={({ camera }) => camera.lookAt(0, 0, 0)}
    >
      <CameraRig z={cameraZ} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
      <pointLight position={[-4, -2, 3]} intensity={30} color="#ff4fd8" />

      <mesh scale={scale} rotation={[rotX, rotY, 0]}>
        <torusKnotGeometry args={[1, 0.32, 200, 32]} />
        <meshStandardMaterial color="#4fc3ff" metalness={0.6} roughness={0.2} />
      </mesh>

      {orbiters.map((i) => {
        const angle = (i / orbiters.length) * Math.PI * 2 + frame / 30;
        const r = 2.6;
        const appear = spring({ frame: frame - 15 - i * 5, fps });
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, Math.sin(angle * 2) * 0.5, Math.sin(angle) * r]}
            scale={appear * 0.25}
          >
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color="#ffd54f" emissive="#ff9800" emissiveIntensity={0.4} />
          </mesh>
        );
      })}
    </ThreeCanvas>
  );
};

const CameraRig: React.FC<{ z: number }> = ({ z }) => {
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    camera.position.set(0, 0, z);
    camera.lookAt(0, 0, 0);
  }, [camera, z]);
  return null;
};
