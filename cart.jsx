"use client";

import { CartDisplay } from "@/components/CartDisplay";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/products">
            <Button
              variant="outline"
              className="flex items-center gap-2 border-gray-300 text-gray-700 hover:bg-gray-100"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Button>
          </Link>
        </div>

        {/* Page Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <ShoppingBag className="w-12 h-12 text-gray-700" />
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          </div>
          <p className="text-gray-500">Review your items before checkout</p>
        </div>

        {/* Cart Display */}
        <div className="max-w-4xl mx-auto bg-white border border-gray-200 shadow-lg rounded-xl p-6">
          <CartDisplay />
        </div>
      </div>
    </div>
  );
}
