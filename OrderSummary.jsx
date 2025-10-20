"use client";

import { useCart } from "@/app/context/CartContext";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function OrderSummary() {
  const { cartItems, cartTotal } = useCart();
  const [imageErrors, setImageErrors] = useState({});
  const [mounted, setMounted] = useState(false);

  // Handle hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleImageError = (itemId) => {
    setImageErrors((prev) => ({ ...prev, [itemId]: true }));
  };

  // Format price function
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  // Calculate totals
  const subtotal = cartTotal;
  const tax = cartTotal * 0.18;
  const total = cartTotal * 1.18;

  if (!mounted) {
    return (
      <div className="bg-white p-6 rounded-lg border sticky top-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="space-y-4 mb-6">
            {[1, 2].map((i) => (
              <div key={i} className="flex gap-3 border-b pb-3">
                <div className="w-16 h-16 bg-gray-200 rounded"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg border sticky top-6 shadow-sm">
      {/* Header */}
      <h2 className="text-xl font-bold mb-4 text-gray-800">Order Summary</h2>

      {/* Cart Items */}
      <div className="space-y-4 mb-6 max-h-80 overflow-y-auto pr-2">
        {cartItems.length === 0 ? (
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-2xl">🛒</span>
            </div>
            <p className="text-gray-500 text-sm">Your cart is empty</p>
          </div>
        ) : (
          cartItems.map((item) => (
            <div
              key={`${item.id}-${item.color || ""}-${item.size || ""}-${
                item.quantity
              }`}
              className="flex gap-3 border-b pb-3 last:border-b-0 last:pb-0 group hover:bg-gray-50 -mx-2 px-2 rounded transition-colors"
            >
              {/* Product Image with Error Handling */}
              <div className="flex-shrink-0 relative">
                {item.image && !imageErrors[item.id] ? (
                  <div className="relative">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={64}
                      height={64}
                      className="w-16 h-16 object-cover rounded-lg border-2 border-gray-200 group-hover:border-blue-200 transition-colors"
                      onError={() => handleImageError(item.id)}
                      priority={false}
                    />
                    {/* Quantity Badge */}
                    {item.quantity > 1 && (
                      <div className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                        {item.quantity}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-lg border-2 border-gray-200 flex items-center justify-center group-hover:border-blue-200 transition-colors">
                    <div
                      className="w-full h-full rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-inner"
                      style={{
                        backgroundColor:
                          item.color ||
                          (item.isCustomized
                            ? item.customization?.color
                            : "#6b7280") ||
                          "#6b7280",
                      }}
                    >
                      {item.isCustomized ? (
                        <span className="text-xs">
                          #{item.customization?.player?.number || "?"}
                        </span>
                      ) : (
                        item.name.charAt(0).toUpperCase()
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-gray-900 mb-1 truncate">
                  {item.name}
                </p>

                <div className="text-xs text-gray-600 space-y-1">
                  {/* Quantity */}
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Qty:</span>
                    <span className="bg-gray-100 px-2 py-0.5 rounded-full">
                      {item.quantity}
                    </span>
                  </div>

                  {/* Color and Size */}
                  <div className="flex flex-wrap gap-2">
                    {item.color && (
                      <div className="flex items-center gap-1">
                        <span className="font-medium">Color:</span>
                        <div className="flex items-center gap-1">
                          <div
                            className="w-3 h-3 rounded border border-gray-300 shadow-sm"
                            style={{ backgroundColor: item.color }}
                          ></div>
                          <span className="text-xs">{item.color}</span>
                        </div>
                      </div>
                    )}

                    {item.size && (
                      <div className="flex items-center gap-1">
                        <span className="font-medium">Size:</span>
                        <span className="bg-gray-100 px-2 py-0.5 rounded-full text-xs">
                          {item.size}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Customization Details */}
                  {item.isCustomized && item.customization && (
                    <div className="mt-2 p-2 bg-blue-50 rounded-lg border border-blue-100">
                      <div className="flex items-center gap-1 mb-1">
                        <span className="text-xs font-medium text-blue-800">
                          Custom:
                        </span>
                        <span className="text-xs text-blue-700">
                          {item.customization.teamName || "Team"}
                        </span>
                      </div>
                      {item.customization.player && (
                        <div className="text-xs text-blue-600">
                          {item.customization.player.name}
                          {item.customization.player.number &&
                            ` #${item.customization.player.number}`}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Price */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-medium text-gray-900 text-sm">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                    <span className="text-xs text-gray-500">
                      {formatPrice(item.price)} each
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Price Breakdown */}
      <div className="space-y-3 text-sm border-t pt-4">
        {/* Subtotal */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium text-gray-900">
            {formatPrice(subtotal)}
          </span>
        </div>

        {/* Shipping */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Shipping</span>
          <span className="text-green-600 font-medium">
            {subtotal > 0 ? "Free" : "₹0"}
          </span>
        </div>

        {/* Tax */}
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Tax (18% GST)</span>
          <span className="font-medium text-gray-900">{formatPrice(tax)}</span>
        </div>

        {/* Divider */}
        <hr className="my-3 border-gray-200" />

        {/* Total */}
        <div className="flex justify-between items-center text-lg font-bold">
          <span className="text-gray-800">Total</span>
          <span className="text-green-600">{formatPrice(total)}</span>
        </div>

        {/* Savings Notice */}
        {subtotal > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-3">
            <div className="flex items-center gap-2 text-green-800">
              <span className="text-sm">🎉</span>
              <span className="text-xs font-medium">
                You save ₹{formatPrice(subtotal * 0.1)} on shipping!
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Additional Info */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h3 className="text-sm font-semibold text-gray-800 mb-2">
          Order Benefits
        </h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-blue-600">📦</span>
            <span className="text-xs text-gray-600">
              Free shipping on all orders
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-green-600">🔒</span>
            <span className="text-xs text-gray-600">
              Secure SSL encrypted payment
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-purple-600">↩️</span>
            <span className="text-xs text-gray-600">30-day return policy</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-orange-600">⚡</span>
            <span className="text-xs text-gray-600">
              Delivery in 5-7 business days
            </span>
          </div>
        </div>
      </div>

      {/* Proceed to Checkout Button */}
      {cartItems.length > 0 && (
        <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]">
          Proceed to Checkout
        </button>
      )}

      {/* Continue Shopping Link */}
      {cartItems.length === 0 && (
        <button className="w-full mt-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg border border-gray-300 transition-colors">
          Continue Shopping
        </button>
      )}
    </div>
  );
}
