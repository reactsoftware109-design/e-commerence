"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useCallback } from "react";

export default function UniformCard({ uniform }) {
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top - 30,
    });
  }, []);

  return (
    <div
      className="relative w-72 aspect-square overflow-hidden rounded-xl shadow-md cursor-pointer group bg-white"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={handleMouseMove}
    >
      {/* Uniform Image */}
      <Image
        src={uniform.image}
        alt={uniform.name}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover w-full h-full block transition-transform duration-300 ease-in-out group-hover:scale-105"
      />

      {/* SALE Tag */}
      {uniform.onSale && (
        <div className="absolute top-3 left-3 z-20">
          <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg animate-pulse">
            SALE
          </span>
        </div>
      )}

      {/* Hover Overlay with View Details link */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
        <Link
          href="/componets/Sportsware"
          className="bg-white text-black font-semibold px-4 py-2 rounded-lg shadow-md hover:bg-gray-200 transition"
        >
          View Details
        </Link>
      </div>

      {/* Tooltip */}
      {hovered && (
        <div
          className="absolute px-3 py-1 bg-gray-900 text-white text-sm rounded-lg shadow-lg pointer-events-none z-50 transition-opacity duration-200"
          style={{
            left: `${tooltipPos.x}px`,
            top: `${tooltipPos.y}px`,
            transform: "translate(-50%, -100%)",
          }}
        >
          {uniform.name}
        </div>
      )}
    </div>
  );
}
