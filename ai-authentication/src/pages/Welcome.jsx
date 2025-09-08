import React, { Suspense } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { TextureLoader, MeshBasicMaterial, CircleGeometry } from "three";
import { useNavigate } from "react-router-dom";

function AvatarDisplay() {
  const url = "/images/avataaars.png"; // must be square PNG
  const texture = useLoader(TextureLoader, url);

  const avatarRadius = 1.5; // circle radius
  const glowScale = avatarRadius * 1.3;

  return (
    <group>
      {/* Glow Circle Behind Avatar */}
      <mesh scale={[glowScale, glowScale, 1]}>
        <circleGeometry args={[avatarRadius, 64]} />
        <meshBasicMaterial color="#ffd700" transparent opacity={0.25} />
      </mesh>

      {/* Circular Avatar */}
      <mesh>
        <circleGeometry args={[avatarRadius, 64]} />
        <meshBasicMaterial map={texture} transparent />
      </mesh>
    </group>
  );
}

function Welcome() {
  const navigate = useNavigate();
  setTimeout(() => {
    navigate("/new");
  }, 3000); // Redirect after 10 seconds

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-100 to-green-50 text-gray-900 px-4 relative overflow-hidden">
      {/* 3D Avatar */}
      <div className="w-64 h-64 mb-6 relative z-10">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <Suspense fallback={null}>
            <AvatarDisplay />
          </Suspense>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            enableRotate={false}
          />
          <Environment preset="sunset" />
        </Canvas>
      </div>

      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center drop-shadow-md">
        Hi, let's get you a new avatar
      </h1>

      {/* Description */}
      <p className="text-center text-gray-600 max-w-md mb-6">
        Avatars represent who you are. They are images that describe your
        personality. Let's select the avatar that fits you best.
      </p>

      {/* Button */}
      <button
        onClick={() => navigate("/new")}
        className="bg-yellow-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
      >
        Get Started
      </button>
    </div>
  );
}

export default Welcome;
