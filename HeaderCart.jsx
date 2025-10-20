"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, Minus } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCart } from "@/app/context/CartContext";

// ✅ Price formatting function
const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(price);

export default function CartPage() {
  const {
    cartItems,
    cartCount,
    cartTotal,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  // ✅ Empty cart state
  if (cartCount === 0) {
    return (
      <ScrollArea className="h-screen">
        <div className="max-w-6xl mx-auto px-4 pt-4 pb-24 text-center">
          <p className="text-gray-500 text-sm">Your cart is empty</p>
          <Link href="/componets/Sportsware">
            <Button className="mt-4 bg-gray-900 hover:bg-gray-800 text-white text-sm py-1 px-3">
              Start Shopping
            </Button>
          </Link>
        </div>
      </ScrollArea>
    );
  }

  return (
    <ScrollArea className="h-screen">
      <div className="max-w-6xl mx-auto px-4 pt-2 pb-20 space-y-4">
        {/* ✅ Page Heading - Compact */}
        <h1 className="text-xl font-bold mb-2">Your Shopping Cart</h1>

        {/* ✅ Cart Items - Compact */}
        <div className="space-y-3">
          {cartItems.map((item) => (
            <div
              key={`${item.id}-${item.color}-${item.size}`}
              className="flex gap-3 p-3 border rounded-lg bg-white shadow-sm"
            >
              {/* Product Image - Smaller */}
              <div className="relative w-16 h-16 flex-shrink-0">
                <Image
                  src={item.image || "/placeholder.png"}
                  alt={item.name}
                  fill
                  className="object-cover rounded"
                />
              </div>

              {/* Product Info - Compact */}
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-xs truncate">{item.name}</h3>

                <div className="text-xs text-gray-600 mt-0.5 space-y-0.5">
                  {item.color && <p>Color: {item.color}</p>}
                  {item.size && <p>Size: {item.size}</p>}
                  <p>Price: {formatPrice(item.price)}</p>
                </div>

                {/* Quantity Controls - Compact */}
                <div className="flex items-center gap-1.5 mt-1.5">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-6 w-6 rounded-full p-0"
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.quantity - 1,
                        item.color,
                        item.size
                      )
                    }
                    disabled={item.quantity <= 1}
                  >
                    <Minus className="w-2.5 h-2.5" />
                  </Button>

                  <span className="text-xs font-medium min-w-5 text-center">
                    {item.quantity}
                  </span>

                  <Button
                    variant="outline"
                    size="sm"
                    className="h-6 w-6 rounded-full p-0"
                    onClick={() =>
                      updateQuantity(
                        item.id,
                        item.quantity + 1,
                        item.color,
                        item.size
                      )
                    }
                  >
                    <Plus className="w-2.5 h-2.5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-auto text-red-500 hover:text-red-600 p-1"
                    onClick={() =>
                      removeFromCart(item.id, item.color, item.size)
                    }
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ Cart Summary - Compact */}
        <div className="border-t pt-4 space-y-3">
          <div className="flex justify-between items-center text-base font-semibold">
            <span>Total:</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={clearCart}
              className="flex-1 text-xs py-1.5"
            >
              Clear Cart
            </Button>
            <Link href="/checkout" className="flex-1">
              <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white text-xs py-1.5">
                Checkout
              </Button>
            </Link>
          </div>

          <Link href="/componets/Sportsware">
            <Button variant="ghost" className="w-full text-xs py-1.5">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </ScrollArea>
  );
}
