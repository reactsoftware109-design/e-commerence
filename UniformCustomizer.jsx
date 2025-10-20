// "use client";

// import { useState } from "react";
// import ThreeDUniform from "./ThreeDUniform";

// // Main Customizer Page Component with Model Upload
// export default function UniformCustomizer() {
//   const [uniformConfig, setUniformConfig] = useState({
//     modelUrl: null,
//     color: "#1e40af",
//     logo: null,
//     playerName: "PLAYER",
//     playerNumber: "10",
//     isRotating: true,
//   });

//   const [uploadedModel, setUploadedModel] = useState(null);

//   const colors = [
//     "#1e40af",
//     "#dc2626",
//     "#16a34a",
//     "#d97706",
//     "#7c3aed",
//     "#000000",
//     "#ffffff",
//     "#ca8a04",
//   ];

//   const sampleLogos = [null, "/sample-logo.png", "/team-logo.png"];

//   // Handle 3D Model Upload
//   const handleModelUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       // Check if file is a supported 3D format
//       const fileName = file.name.toLowerCase();
//       if (!fileName.endsWith(".glb") && !fileName.endsWith(".gltf")) {
//         alert("Please upload a .glb or .gltf file");
//         return;
//       }

//       const modelUrl = URL.createObjectURL(file);
//       setUploadedModel(modelUrl);
//       setUniformConfig((prev) => ({ ...prev, modelUrl: modelUrl }));
//     }
//   };

//   // Handle Logo Upload
//   const handleLogoUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       const logoUrl = URL.createObjectURL(file);
//       setUniformConfig((prev) => ({ ...prev, logo: logoUrl }));
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 p-4">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-gray-900 mb-4">
//             🎽 3D Uniform Customizer
//           </h1>
//           <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//             Upload your 3D uniform model and customize it in real-time. Add
//             colors, logos, and player details.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* 3D Preview Section */}
//           <div className="lg:col-span-2">
//             <div className="bg-white rounded-2xl shadow-2xl p-6">
//               <div className="flex items-center justify-between mb-4">
//                 <h2 className="text-2xl font-bold text-gray-900">
//                   3D Live Preview
//                 </h2>
//                 <div className="flex items-center gap-2">
//                   <span className="text-sm text-gray-600">Auto-rotate</span>
//                   <label className="relative inline-flex items-center cursor-pointer">
//                     <input
//                       type="checkbox"
//                       checked={uniformConfig.isRotating}
//                       onChange={(e) =>
//                         setUniformConfig((prev) => ({
//                           ...prev,
//                           isRotating: e.target.checked,
//                         }))
//                       }
//                       className="sr-only peer"
//                     />
//                     <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
//                   </label>
//                 </div>
//               </div>

//               <ThreeDUniform
//                 modelUrl={uniformConfig.modelUrl}
//                 color={uniformConfig.color}
//                 logo={uniformConfig.logo}
//                 playerName={uniformConfig.playerName}
//                 playerNumber={uniformConfig.playerNumber}
//                 isRotating={uniformConfig.isRotating}
//                 className="h-96 lg:h-[500px] rounded-xl"
//               />
//             </div>
//           </div>

//           {/* Customization Controls */}
//           <div className="bg-white rounded-2xl shadow-2xl p-6 h-fit sticky top-4">
//             <h2 className="text-2xl font-bold text-gray-900 mb-6">
//               Customize Your Uniform
//             </h2>

//             {/* 3D Model Upload */}
//             <div className="mb-6">
//               <h3 className="text-lg font-semibold text-gray-800 mb-3">
//                 📁 Upload 3D Model
//               </h3>
//               <div className="mb-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Upload 3D Uniform Model (.glb or .gltf)
//                 </label>
//                 <input
//                   type="file"
//                   accept=".glb,.gltf"
//                   onChange={handleModelUpload}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
//                 />
//                 <p className="text-xs text-gray-500 mt-1">
//                   Supported formats: .glb, .gltf
//                 </p>
//               </div>
//               {uploadedModel && (
//                 <div className="p-3 bg-green-50 rounded-lg">
//                   <p className="text-green-700 text-sm">
//                     ✅ 3D Model uploaded successfully!
//                   </p>
//                 </div>
//               )}
//             </div>

//             {/* Color Selection */}
//             <div className="mb-6">
//               <h3 className="text-lg font-semibold text-gray-800 mb-3">
//                 🎨 Uniform Color
//               </h3>
//               <div className="flex flex-wrap gap-3">
//                 {colors.map((color) => (
//                   <button
//                     key={color}
//                     onClick={() =>
//                       setUniformConfig((prev) => ({ ...prev, color }))
//                     }
//                     className={`w-12 h-12 rounded-full border-4 transition-all duration-200 hover:scale-110 ${
//                       uniformConfig.color === color
//                         ? "border-blue-500 scale-110 shadow-lg"
//                         : "border-gray-300"
//                     }`}
//                     style={{ backgroundColor: color }}
//                     title={color}
//                   />
//                 ))}
//               </div>
//             </div>

//             {/* Logo Selection */}
//             <div className="mb-6">
//               <h3 className="text-lg font-semibold text-gray-800 mb-3">
//                 🏆 Team Logo
//               </h3>

//               {/* Logo Upload */}
//               <div className="mb-4">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Upload Custom Logo
//                 </label>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={handleLogoUpload}
//                   className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
//                 />
//               </div>

//               {/* Predefined Logos */}
//               <div className="flex flex-wrap gap-3">
//                 {sampleLogos.map((logo, index) => (
//                   <button
//                     key={index}
//                     onClick={() =>
//                       setUniformConfig((prev) => ({ ...prev, logo }))
//                     }
//                     className={`w-16 h-16 rounded-xl border-2 flex flex-col items-center justify-center transition-all duration-200 hover:scale-105 ${
//                       uniformConfig.logo === logo
//                         ? "border-blue-500 scale-105 bg-blue-50"
//                         : "border-gray-300 bg-gray-100"
//                     }`}
//                   >
//                     {logo ? (
//                       <>
//                         <div className="text-lg">🖼️</div>
//                         <span className="text-xs mt-1 text-gray-600">
//                           Logo {index}
//                         </span>
//                       </>
//                     ) : (
//                       <>
//                         <div className="text-lg">❌</div>
//                         <span className="text-xs mt-1 text-gray-600">
//                           No Logo
//                         </span>
//                       </>
//                     )}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Player Details */}
//             <div className="space-y-4 mb-6">
//               <h3 className="text-lg font-semibold text-gray-800 mb-3">
//                 👤 Player Details
//               </h3>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Player Name
//                 </label>
//                 <input
//                   type="text"
//                   value={uniformConfig.playerName}
//                   onChange={(e) =>
//                     setUniformConfig((prev) => ({
//                       ...prev,
//                       playerName: e.target.value,
//                     }))
//                   }
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
//                   placeholder="Enter player name"
//                   maxLength={15}
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Player Number
//                 </label>
//                 <input
//                   type="text"
//                   value={uniformConfig.playerNumber}
//                   onChange={(e) =>
//                     setUniformConfig((prev) => ({
//                       ...prev,
//                       playerNumber: e.target.value
//                         .replace(/\D/g, "")
//                         .slice(0, 2),
//                     }))
//                   }
//                   className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
//                   placeholder="Enter number (1-99)"
//                   maxLength={2}
//                 />
//               </div>
//             </div>

//             {/* Action Buttons */}
//             <div className="space-y-3">
//               <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-[1.02] shadow-lg">
//                 💾 Save Uniform Design
//               </button>

//               <button
//                 onClick={() =>
//                   setUniformConfig({
//                     modelUrl: uploadedModel, // Keep uploaded model
//                     color: "#1e40af",
//                     logo: null,
//                     playerName: "PLAYER",
//                     playerNumber: "10",
//                     isRotating: true,
//                   })
//                 }
//                 className="w-full bg-gray-200 text-gray-800 py-3 px-6 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-200"
//               >
//                 🔄 Reset Customization
//               </button>
//             </div>

//             {/* Features List */}
//             <div className="mt-6 p-4 bg-blue-50 rounded-lg">
//               <h4 className="font-semibold text-blue-900 mb-2">✨ Features:</h4>
//               <ul className="text-sm text-blue-800 space-y-1">
//                 <li>• Upload Custom 3D Models</li>
//                 <li>• 360° Rotation & Zoom</li>
//                 <li>• Real-time Color Changes</li>
//                 <li>• Custom Logo Upload</li>
//                 <li>• Player Name & Number</li>
//                 <li>• Auto-rotate Toggle</li>
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
