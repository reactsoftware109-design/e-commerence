"use client";

import { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Toast } from "@/app/componets/Toast.jsx";
import { useCart } from "@/app/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";

export default function AddToCartDialog({ product }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0] || "default"
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "M");
  const [showMsg, setShowMsg] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [flyImage, setFlyImage] = useState(false);

  const { addToCart } = useCart();

  const unitPrice = product.price;
  const totalPrice = useMemo(() => unitPrice * quantity, [unitPrice, quantity]);

  const handleIncrement = () => setQuantity(quantity + 1);
  const handleDecrement = () => quantity > 1 && setQuantity(quantity - 1);

  const handleAdd = () => {
    addToCart(product, quantity, selectedColor, selectedSize);

    // ✅ Toast show
    setShowMsg(true);

    // ✅ Fly image animation
    setFlyImage(true);
    setTimeout(() => setFlyImage(false), 1200);

    // Close dialog
    setIsDialogOpen(false);
  };

  return (
    <>
      {/* Trigger Button - Compact */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button className="w-20 px-2 py-1 rounded-full text-xs bg-white text-gray-900 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition-colors duration-200 shadow-sm">
            Add to Cart
          </Button>
        </DialogTrigger>

        {/* Compact Dialog */}
        <DialogContent className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[320px] bg-white rounded-lg shadow-lg p-4">
          <DialogHeader className="flex flex-row items-center gap-3">
            {/* Compact Image */}
            <div className="w-16 h-16 relative">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="rounded-md object-cover"
              />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-sm font-semibold line-clamp-2">
                {product.name}
              </DialogTitle>
              <p className="text-gray-600 text-xs">
                {new Intl.NumberFormat("en-PK", {
                  style: "currency",
                  currency: "PKR",
                }).format(unitPrice)}
              </p>
            </div>
          </DialogHeader>

          {/* Options - Compact */}
          <div className="mt-3 space-y-3">
            {/* Colors */}
            {product.colors?.length > 0 && (
              <div>
                <p className="text-xs font-medium mb-1">Color:</p>
                <div className="flex gap-1">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      style={{ backgroundColor: color }}
                      className={`w-6 h-6 rounded-full border ${
                        selectedColor === color
                          ? "border-black scale-110"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                      onClick={() => setSelectedColor(color)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div>
                <p className="text-xs font-medium mb-1">Size:</p>
                <div className="flex flex-wrap gap-1">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={`px-2 py-1 border rounded text-xs ${
                        selectedSize === size
                          ? "bg-gray-900 text-white border-gray-900"
                          : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
                      }`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity - Compact */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-medium">Quantity:</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  className="w-8 h-8 text-sm rounded-full bg-white border-gray-300 hover:bg-gray-50 p-0"
                  onClick={handleDecrement}
                  disabled={quantity <= 1}
                >
                  −
                </Button>
                <span className="text-sm font-semibold min-w-[1.5rem] text-center">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  className="w-8 h-8 text-sm rounded-full bg-white border-gray-300 hover:bg-gray-50 p-0"
                  onClick={handleIncrement}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Total - Compact */}
            <div className="border-t pt-2 mt-1">
              <p className="text-right text-sm font-bold">
                Total:{" "}
                {new Intl.NumberFormat("en-PK", {
                  style: "currency",
                  currency: "PKR",
                }).format(totalPrice)}
              </p>
            </div>
          </div>

          {/* Confirm Button - Compact */}
          <DialogFooter className="mt-2">
            <Button
              className="w-full bg-white text-gray-900 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 py-1.5 rounded-full text-xs font-semibold shadow-sm"
              onClick={handleAdd}
            >
              Confirm Add to Cart
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ✅ Compact Toast */}
      <Toast
        message="✅ Added to cart!"
        show={showMsg}
        onHide={() => setShowMsg(false)}
        position="top-right"
      />

      {/* ✅ Compact Fly Product Image */}
      <AnimatePresence>
        {flyImage && (
          <motion.div
            className="fixed w-12 h-12 z-50 pointer-events-none"
            initial={{
              top: "50%",
              left: "50%",
              x: "-50%",
              y: "-50%",
              scale: 1,
            }}
            animate={{
              top: "16px",
              right: "32px",
              left: "auto",
              x: 0,
              y: 0,
              scale: 0.25,
              opacity: 0.8,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <Image
              src={product.image}
              alt="fly"
              fill
              className="rounded-md object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
 