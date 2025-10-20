// "use client";

// import { useState, useRef } from "react";
// import { Canvas, useFrame } from "@react-three/fiber";
// import { OrbitControls, Text, useTexture } from "@react-three/drei";
// import * as THREE from "three";

// // 3D Uniform Component
// function UniformModel({ color, logo, number, name, numberPosition }) {
//   const meshRef = useRef();
//   const logoTexture = useTexture(logo || "/blank.png");

//   // Basic uniform geometry
//   return (
//     <group ref={meshRef}>
//       {/* Front of Jersey */}
//       <mesh position={[0, 0, 0.1]}>
//         <planeGeometry args={[2, 2.5]} />
//         <meshStandardMaterial color={color} />
//       </mesh>

//       {/* Back of Jersey */}
//       <mesh position={[0, 0, -0.1]} rotation={[0, Math.PI, 0]}>
//         <planeGeometry args={[2, 2.5]} />
//         <meshStandardMaterial color={color} />
//       </mesh>

//       {/* Logo on Front */}
//       {logo && (
//         <mesh position={[0, 0.3, 0.11]}>
//           <planeGeometry args={[0.4, 0.4]} />
//           <meshStandardMaterial map={logoTexture} transparent />
//         </mesh>
//       )}

//       {/* Number on Back */}
//       {number && (
//         <Text
//           position={[0, 0, -0.11]}
//           fontSize={0.3}
//           color="white"
//           anchorX="center"
//           anchorY="middle"
//         >
//           {number}
//         </Text>
//       )}

//       {/* Name on Back */}
//       {name && (
//         <Text
//           position={[0, -0.3, -0.11]}
//           fontSize={0.15}
//           color="white"
//           anchorX="center"
//           anchorY="middle"
//         >
//           {name}
//         </Text>
//       )}
//     </group>
//   );
// }

// // Main Customizer Component
// export default function UniformCustomizer() {
//   const [customization, setCustomization] = useState({
//     color: "#1e40af",
//     logo: null,
//     number: "10",
//     name: "PLAYER",
//     numberPosition: "back",
//   });

//   const [logoPreview, setLogoPreview] = useState(null);

//   const handleColorChange = (newColor) => {
//     setCustomization((prev) => ({ ...prev, color: newColor }));
//   };

//   const handleLogoUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         setLogoPreview(e.target.result);
//         setCustomization((prev) => ({ ...prev, logo: e.target.result }));
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleNumberChange = (event) => {
//     setCustomization((prev) => ({ ...prev, number: event.target.value }));
//   };

//   const handleNameChange = (event) => {
//     setCustomization((prev) => ({ ...prev, name: event.target.value }));
//   };

//   const presetColors = [
//     "#1e40af",
//     "#dc2626",
//     "#16a34a",
//     "#ca8a04",
//     "#7c3aed",
//     "#000000",
//     "#ffffff",
//     "#64748b",
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-3xl font-bold text-gray-900 mb-2">
//           3D Uniform Customizer
//         </h1>
//         <p className="text-gray-600 mb-8">
//           Design your custom uniform in real-time
//         </p>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* 3D Preview */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-lg shadow-lg p-4 h-96">
//               <Canvas camera={{ position: [0, 0, 5] }}>
//                 <ambientLight intensity={0.5} />
//                 <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
//                 <UniformModel {...customization} />
//                 <OrbitControls enableZoom={true} enablePan={true} />
//               </Canvas>
//             </div>
//           </div>

//           {/* Customization Controls */}
//           <div className="space-y-6">
//             {/* Color Selection */}
//             <div className="bg-white rounded-lg shadow-lg p-6">
//               <h3 className="text-lg font-semibold mb-4">Uniform Color</h3>
//               <div className="grid grid-cols-4 gap-3">
//                 {presetColors.map((color) => (
//                   <button
//                     key={color}
//                     onClick={() => handleColorChange(color)}
//                     className={`w-10 h-10 rounded-full border-2 ${
//                       customization.color === color
//                         ? "border-blue-500 scale-110"
//                         : "border-gray-300"
//                     }`}
//                     style={{ backgroundColor: color }}
//                   />
//                 ))}
//               </div>
//               <input
//                 type="color"
//                 value={customization.color}
//                 onChange={(e) => handleColorChange(e.target.value)}
//                 className="w-full mt-3 h-10 rounded border border-gray-300"
//               />
//             </div>

//             {/* Logo Upload */}
//             <div className="bg-white rounded-lg shadow-lg p-6">
//               <h3 className="text-lg font-semibold mb-4">Team Logo</h3>
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handleLogoUpload}
//                 className="w-full p-2 border border-gray-300 rounded mb-3"
//               />
//               {logoPreview && (
//                 <div className="mt-2">
//                   <p className="text-sm text-gray-600 mb-2">Logo Preview:</p>
//                   <img
//                     src={logoPreview}
//                     alt="Logo preview"
//                     className="w-20 h-20 object-contain border border-gray-300 rounded"
//                   />
//                 </div>
//               )}
//             </div>

//             {/* Player Details */}
//             <div className="bg-white rounded-lg shadow-lg p-6">
//               <h3 className="text-lg font-semibold mb-4">Player Details</h3>

//               <div className="space-y-3">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Player Number
//                   </label>
//                   <input
//                     type="text"
//                     value={customization.number}
//                     onChange={handleNumberChange}
//                     className="w-full p-2 border border-gray-300 rounded"
//                     placeholder="Enter number"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">
//                     Player Name
//                   </label>
//                   <input
//                     type="text"
//                     value={customization.name}
//                     onChange={handleNameChange}
//                     className="w-full p-2 border border-gray-300 rounded"
//                     placeholder="Enter name"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="bg-white rounded-lg shadow-lg p-6">
//               <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
//                 Save Design
//               </button>
//               <button className="w-full bg-white text-gray-900 border border-gray-300 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors mt-3">
//                 Add to Cart
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
