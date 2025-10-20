"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Download, ZoomIn } from "lucide-react";

export default function ProductMockups({ product }) {
  const [currentMockup, setCurrentMockup] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  // Fixed image paths - remove "/public" from the paths
  const mockupImages = [
    "/mockups/Virtualthreads.png", // Front view
    "/mockups/walking-tshirt-animation-mockup-customizable-template-0001-9KJy2.jpeg", // Back view
    "/mockups/Virtualthreads.png", // Side view
    "/mockups/walking-tshirt-animation-mockup-customizable-template-0001-9KJy2.jpeg", // 45-degree angle
    "/mockups/Virtualthreads.png", // Flat lay
  ];

  const mockupLabels = [
    "Front View",
    "Back View",
    "Side View",
    "45° Angle",
    "Flat Lay",
  ];

  const nextMockup = () => {
    setCurrentMockup((prev) => (prev + 1) % mockupImages.length);
  };

  const prevMockup = () => {
    setCurrentMockup(
      (prev) => (prev - 1 + mockupImages.length) % mockupImages.length
    );
  };

  const downloadMockup = () => {
    const link = document.createElement("a");
    link.href = mockupImages[currentMockup];
    link.download = `${product?.name || "product"}-${mockupLabels[currentMockup]
      .toLowerCase()
      .replace(" ", "-")}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-lg border shadow-sm">
      {/* Main Mockup Display */}
      <div className="relative h-96 bg-gray-50 rounded-t-lg overflow-hidden">
        <div
          className={`relative w-full h-full transition-transform duration-300 ${
            isZoomed ? "scale-110 cursor-zoom-out" : "cursor-zoom-in"
          }`}
          onClick={() => setIsZoomed(!isZoomed)}
        >
          {mockupImages[currentMockup] && (
            <Image
              src={mockupImages[currentMockup]}
              alt={`${product?.name || "Product"} - ${
                mockupLabels[currentMockup]
              }`}
              fill
              className="object-contain"
              priority
            />
          )}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevMockup}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg border transition-all z-10"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextMockup}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg border transition-all z-10"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex gap-2 z-10">
          <button
            onClick={() => setIsZoomed(!isZoomed)}
            className="bg-white/90 hover:bg-white p-2 rounded-lg shadow-lg border transition-all"
            title={isZoomed ? "Zoom Out" : "Zoom In"}
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={downloadMockup}
            className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg shadow-lg flex items-center gap-2 transition-all"
          >
            <Download className="w-4 h-4" />
          </button>
        </div>

        {/* Current View Label */}
        <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm z-10">
          {mockupLabels[currentMockup]}
        </div>

        {/* Image Counter */}
        <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-xs z-10">
          {currentMockup + 1} / {mockupImages.length}
        </div>
      </div>

      {/* Thumbnail Navigation */}
      <div className="p-4 border-t">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {mockupImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentMockup(index)}
              className={`flex-shrink-0 relative w-16 h-16 rounded-lg border-2 overflow-hidden transition-all ${
                currentMockup === index
                  ? "border-blue-500 ring-2 ring-blue-200"
                  : "border-gray-300 hover:border-gray-400"
              }`}
            >
              <Image
                src={image}
                alt={`Thumbnail ${index + 1}`}
                fill
                className="object-cover"
              />
              <div
                className={`absolute inset-0 bg-black/40 ${
                  currentMockup === index
                    ? "opacity-0"
                    : "opacity-0 hover:opacity-20"
                } transition-opacity`}
              />
            </button>
          ))}
        </div>

        {/* View Instructions */}
        <div className="flex items-center justify-between mt-3 text-sm text-gray-600">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1">
              <ZoomIn className="w-3 h-3" />
              Click to zoom
            </span>
            <span>🖱️ Navigate with arrows</span>
          </div>
          <button
            onClick={downloadMockup}
            className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
          >
            <Download className="w-3 h-3" />
            Download
          </button>
        </div>
      </div>
    </div>
  );
}
