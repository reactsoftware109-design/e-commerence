"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import AddToCartDialog from "@/app/componets/AddToCartDialogCard.jsx";

// ---------------- Wishlist Button ----------------
function WishlistButton({ isWishlisted, toggleWishlist }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation(); // Prevent link click
        toggleWishlist();
      }}
      className={`absolute top-1 right-1 z-20 p-2 rounded-full shadow-lg backdrop-blur-sm transition-transform hover:scale-110 ${
        isWishlisted ? "bg-red-500 text-white" : "bg-white text-gray-600"
      }`}
    >
      <Heart
        className="w-4 h-4"
        fill={isWishlisted ? "currentColor" : "none"}
      />
    </button>
  );
}

// ---------------- Grid Card ----------------
export function ProductCard({ product, index }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const toggleWishlist = () => setIsWishlisted((prev) => !prev);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="h-full w-full"
    >
      <Card className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-[450px] p-3 pb-0">
        {/* Image + View */}
        <div className="relative w-full h-74">
          <Link
            href={`/customize/${product.id}`}
            className="absolute inset-0 z-0"
          >
            <div className="relative w-full h-64 sm:h-70 md:h-70 lg:h-60  overflow-hidden rounded-xl">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority={index < 4}
              />
            </div>

            <div className="absolute top-1 left-1 bg-white bg-opacity-80 text-xs px-2 py-0.5 rounded z-10">
              View
            </div>
          </Link>

          {/* Wishlist Button */}
          <WishlistButton
            isWishlisted={isWishlisted}
            toggleWishlist={toggleWishlist}
          />
        </div>

        {/* Content */}
        <CardContent className="flex flex-col justify-between flex-1 p-2 space-y-2">
          <div>
            <h3 className="text-md font-semibold line-clamp-3">
              {product.name}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-4">
              {product.description}
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-0">
              <div className="flex items-center gap-1">
                <span className="text-lg font-bold text-gray-900">
                  ₹{product.price}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  ₹{product.originalPrice}
                </span>
              </div>
              <div className="text-xs bg-green-100 text-green-800 px-1 py-0.5 rounded">
                Save ₹{product.originalPrice - product.price}
              </div>
            </div>

            <div className="flex items-center gap-1 mb-1">
              {product.colors.slice(0, 4).map((color) => (
                <div
                  key={color}
                  className="w-3.5 h-3.5 rounded-full border border-gray-300"
                  style={{ backgroundColor: color }}
                />
              ))}
              {product.colors.length > 4 && (
                <div className="text-xs text-gray-500">
                  +{product.colors.length - 4}
                </div>
              )}
            </div>

            <div className="w-max">
              <AddToCartDialog product={product} buttonWidth="w-28 md:w-32" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ---------------- Row Card ----------------
export function ProductRow({ product, index }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const toggleWishlist = () => setIsWishlisted((prev) => !prev);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="w-full"
    >
      <Card className="hover:shadow-lg w-full transition-shadow flex flex-col md:flex-row overflow-hidden h-80">
        <div className="relative w-full md:w-1/3 h-64 md:h-full"> 
          <Link
            href={`/customize/${product.id}`}
            className="absolute inset-0 z-0"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover w-full h-full" 
              priority={index < 4}
            />
            <div className="absolute top-1 left-1 bg-white bg-opacity-80 text-xs px-2 py-0.5 rounded z-10">
              View
            </div>
          </Link>

          {/* Wishlist Button */}
          <WishlistButton
            isWishlisted={isWishlisted}
            toggleWishlist={toggleWishlist}
          />
        </div>

        <CardContent className="flex-1 p-4 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold line-clamp-2">
              {product.name}
            </h3>
            <p className="text-gray-600 text-sm line-clamp-3">
              {product.description}
            </p>

            <div className="flex items-center gap-2 mt-1">
              <span className="text-xl font-bold text-gray-900">
                ₹{product.price}
              </span>
              <span className="text-sm text-gray-500 line-through">
                ₹{product.originalPrice}
              </span>
              <span className="text-xs bg-green-100 text-green-800 px-1 py-0.5 rounded">
                Save ₹{product.originalPrice - product.price}
              </span>
            </div>

            <div className="flex items-center gap-1 mt-1">
              <span className="text-sm text-gray-600">Colors:</span>
              {product.colors.slice(0, 6).map((color) => (
                <div
                  key={color}
                  className="w-3.5 h-3.5 rounded-full border border-gray-300"
                  style={{ backgroundColor: color }}
                />
              ))}
              {product.colors.length > 6 && (
                <span className="text-xs text-gray-500">
                  +{product.colors.length - 6}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 mt-1">
              <span className="text-sm text-gray-600">Sizes:</span>
              {product.sizes.map((size) => (
                <span
                  key={size}
                  className="text-xs border border-gray-300 px-1.5 py-0.5 rounded"
                >
                  {size}
                </span>
              ))}
            </div>
            <div className="mt-4">
              <AddToCartDialog product={product} buttonWidth="w-28 md:w-32" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}