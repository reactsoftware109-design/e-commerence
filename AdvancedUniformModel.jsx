"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, useTexture } from "@react-three/drei";
import * as THREE from "three";

export function AdvancedUniformModel({
  color,
  logo,
  number,
  name,
  texture,
  material = "fabric",
}) {
  const meshRef = useRef();
  const logoTexture = useTexture(logo || "/blank.png");

  // Create different materials based on selection
  const uniformMaterial = useMemo(() => {
    const baseColor = new THREE.Color(color);

    switch (material) {
      case "fabric":
        return new THREE.MeshStandardMaterial({
          color: baseColor,
          roughness: 0.8,
          metalness: 0.1,
        });
      case "glossy":
        return new THREE.MeshStandardMaterial({
          color: baseColor,
          roughness: 0.3,
          metalness: 0.7,
        });
      case "matte":
        return new THREE.MeshStandardMaterial({
          color: baseColor,
          roughness: 1.0,
          metalness: 0.0,
        });
      default:
        return new THREE.MeshStandardMaterial({ color: baseColor });
    }
  }, [color, material]);

  useFrame((state) => {
    // Add subtle animation
    if (meshRef.current) {
      meshRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <group ref={meshRef}>
      {/* Main Jersey Body */}
      <mesh>
        <cylinderGeometry args={[1, 1.2, 2.5, 8, 1, true]} />
        <primitive object={uniformMaterial} />
      </mesh>

      {/* Sleeves */}
      <mesh position={[1.3, 0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.4, 0.3, 1.5, 8]} />
        <primitive object={uniformMaterial} />
      </mesh>
      <mesh position={[-1.3, 0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.4, 0.3, 1.5, 8]} />
        <primitive object={uniformMaterial} />
      </mesh>

      {/* Logo on Chest */}
      {logo && (
        <mesh position={[0, 0.8, 0.6]}>
          <planeGeometry args={[0.5, 0.5]} />
          <meshStandardMaterial map={logoTexture} transparent />
        </mesh>
      )}

      {/* Number on Back */}
      {number && (
        <Text
          position={[0, 0.5, -0.6]}
          fontSize={0.3}
          color="white"
          anchorX="center"
          anchorY="middle"
          font="/fonts/inter-bold.woff" // Add your font file
        >
          {number}
        </Text>
      )}

      {/* Name on Back */}
      {name && (
        <Text
          position={[0, 0.1, -0.6]}
          fontSize={0.15}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {name.toUpperCase()}
        </Text>
      )}
    </group>
  );
}
