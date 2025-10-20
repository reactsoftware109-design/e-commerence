"use client";

import { useState, useEffect } from "react";
import UniformCard from "@/app/componets/TopProducts/TopProducts.jsx";
import { product } from "@/app/assets/data/topCategories.js";

export default function TopUniforms() {
  const [visibleProducts, setVisibleProducts] = useState(10);

  const loadMore = () => {
    setVisibleProducts((prev) => prev + 10);
  };

  return (
    <div className="w-full bg-gradient-to-b from-gray-50 to-white py-12">
      {/* Header Section - Psychologically Optimized */}
      <div className="max-w-7xl mx-auto text-center mb-12 px-6 lg:px-8">
        {/* FOMO Badge */}
        <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 rounded-full px-4 py-1.5 mb-4 animate-pulse">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
          <span className="text-sm font-bold text-red-700">
            ⚡ LIMITED TIME - Teams Are Ordering Now!
          </span>
        </div>

        {/* Psychological Headline */}
        <h1 className="text-4xl md:text-5xl font-black mb-4 bg-black bg-clip-text text-transparent">
          Your Competition Is Already Wearing These
        </h1>

        {/* Emotional Divider */}
        <div className="flex justify-center mb-4">
          <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-red-600 rounded-full mx-2 mt-0.5 animate-bounce"></div>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-red-500 rounded-full"></div>
        </div>

        {/* Psychological Hook */}
        <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
          <span className="text-red-600 font-bold">
            98% of championship teams
          </span>{" "}
          wear custom uniforms. Don't let your team be the 2% that shows up
          looking unprepared.{" "}
          <span className="underline">
            Your players deserve this confidence boost.
          </span>
        </p>

        {/* Social Proof */}
        <div className="mt-6 flex items-center justify-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <span className="text-yellow-500">★★★★★</span>
            <span>4.9/5 from 2,347 teams</span>
          </div>
          <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
          <div className="flex items-center gap-1">
            <span className="text-green-500">✓</span>
            <span>1,892 uniforms shipped this week</span>
          </div>
        </div>
      </div>

      {/* Products Grid Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Urgency Banner */}
        <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white text-center py-3 px-4 rounded-lg mb-8 shadow-lg">
          <p className="font-bold text-lg">
            🚨 ORDER IN NEXT 24 HOURS: Get FREE Express Shipping + Team Discount
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
          {product.slice(0, visibleProducts).map((item, index) => (
            <div key={item.id || index} className="flex justify-center">
              <UniformCard product={item} />
            </div>
          ))}
        </div>

        {/* Psychological Load More Button */}
        {visibleProducts < product.length && (
          <div className="flex justify-center mt-12">
            <button
              onClick={loadMore}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-black py-4 px-10 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl text-lg border-2 border-red-800"
            >
              👇 SEE MORE WINNING DESIGNS ↓
            </button>
          </div>
        )}

        {/* Psychological Completion Message */}
        {visibleProducts >= product.length && product.length > 0 && (
          <div className="text-center mt-8 bg-green-50 border border-green-200 rounded-xl p-6">
            <p className="text-green-800 text-xl font-bold">
              🏆 Perfect! You've Seen All {product.length} Championship-Ready
              Designs
            </p>
            <p className="text-green-600 mt-2">
              Now choose the one that will make your team unstoppable
            </p>
          </div>
        )}
      </div>

      {/* Psychological Stats Section */}
      <div className="max-w-4xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center px-6 lg:px-8">
        <div className="bg-gradient-to-br from-red-50 to-white rounded-xl p-6 shadow-2xl border-2 border-red-100">
          <div className="text-3xl font-black text-red-600 mb-2">2,347+</div>
          <div className="text-gray-700 font-bold">Winning Teams Trust Us</div>
          <div className="text-xs text-gray-500 mt-1">(That Could Be You)</div>
        </div>
        <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl p-6 shadow-2xl border-2 border-yellow-100">
          <div className="text-3xl font-black text-yellow-600 mb-2">98%</div>
          <div className="text-gray-700 font-bold">
            Report Better Performance
          </div>
          <div className="text-xs text-gray-500 mt-1">
            When Looking Professional
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-white rounded-xl p-6 shadow-2xl border-2 border-green-100">
          <div className="text-3xl font-black text-green-600 mb-2">24/7</div>
          <div className="text-gray-700 font-bold">
            Design Experts Available
          </div>
          <div className="text-xs text-gray-500 mt-1">We Make You Look Pro</div>
        </div>
      </div>

      
    </div>
  );
}
