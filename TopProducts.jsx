"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Sparkles } from "lucide-react";

export default function UniformCard({ product }) {
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  return (
    <div className="w-full flex justify-center items-center relative">
      {/* ✅ Now using /custom/ instead of /customize/ */}
      <Link href={`/custom/${product.slug || product.id}`}>
        <div
          className="relative w-70 h-70 overflow-hidden cursor-pointer group"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setTooltipPos({
              x: e.clientX - rect.left,
              y: e.clientY - rect.top - 30,
            });
          }}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover w-full h-full transition-all duration-300 ease-in-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Tooltip - Compact Customize Now */}
          {hovered && (
            <div
              className="absolute px-3 py-1.5 bg-green-500 text-black text-xs font-semibold rounded-lg shadow-md pointer-events-none z-50 whitespace-nowrap flex items-center gap-1 border border-green-300"
              style={{
                left: tooltipPos.x,
                top: tooltipPos.y,
                transform: "translate(-50%, -100%)",
              }}
            >
              <Sparkles className="w-3 h-3" />
              Customize Now
            </div>
          )}

          {/* Product Name Overlay - Yahan product name rahega */}
          <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <p className="text-center text-sm font-medium">{product.name}</p>
          </div>
        </div>
      </Link>
    </div>
  );
}
