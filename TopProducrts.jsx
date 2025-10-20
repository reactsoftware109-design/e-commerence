 // TopProducts.jsx with black & green theme
"use client";

import UniformCard from "@/app/componets/TopProducts/TopProducts.jsx";
import { product } from "@/app/assets/data/topCategories.js";

export default function TopProducts() {
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 bg-black text-white">
      {/* Header with green accent */}
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-green-500">
        Top Uniforms & Jerseys
      </h2>

      {/* Grid container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {product.map((item) => (
          <UniformCard 
            key={item.id} 
            product={item} 
            priority={item.id <= 4}
            // Add custom styling props if needed
          />
        ))}
      </div>

      {/* Optional: Green accent element */}
      <div className="mt-8 text-center">
        <button className="bg-green-500 hover:bg-green-600 text-black font-bold py-3 px-6 rounded-lg transition-colors">
          View All Products
        </button>
      </div>
    </section>
  );
}