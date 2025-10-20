import { useCart } from "@/app/context/CartContext";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ShoppingCart, Trash2, Plus, Minus, Shirt } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CartIcon() {
  const {
    cartItems,
    cartTotal,
    isOpen,
    setIsOpen,
    message,
    removeFromCart,
    updateQuantity,
  } = useCart();

  return (
    <>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <div className="relative cursor-pointer p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <ShoppingCart className="w-6 h-6 text-gray-700" />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </div>
        </SheetTrigger>

        <SheetContent side="right" className="w-80 sm:w-96">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              Your Cart (
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)
            </SheetTitle>
          </SheetHeader>

          <div className="mt-4 h-full flex flex-col">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-32 text-gray-500">
                <ShoppingCart className="w-12 h-12 mb-2 opacity-50" />
                <p>Your cart is empty</p>
                <Button asChild className="mt-3">
                  <Link href="/products" onClick={() => setIsOpen(false)}>
                    Browse Products
                  </Link>
                </Button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto space-y-3">
                  {cartItems.map((item, index) => (
                    <div
                      key={`${item.id}-${index}`}
                      className="flex gap-3 p-3 border rounded-lg"
                    >
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-gray-200 to-gray-300 rounded flex items-center justify-center">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-10 h-10 object-cover rounded"
                          />
                        ) : (
                          <Shirt className="w-6 h-6 text-gray-500" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">
                          {item.name}
                        </h4>
                        <p className="text-xs text-gray-600">
                          ${item.price} each
                        </p>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity - 1,
                                item.color,
                                item.size
                              )
                            }
                            className="w-6 h-6 rounded border flex items-center justify-center hover:bg-gray-100"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity + 1,
                                item.color,
                                item.size
                              )
                            }
                            className="w-6 h-6 rounded border flex items-center justify-center hover:bg-gray-100"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between">
                        <button
                          onClick={() =>
                            removeFromCart(item.id, item.color, item.size)
                          }
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <p className="text-sm font-medium">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Cart Summary */}
                <div className="border-t pt-4 mt-4 space-y-3">
                  <div className="flex justify-between items-center font-medium">
                    <span>Subtotal:</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>

                  <Button asChild className="w-full">
                    <Link href="/cart" onClick={() => setIsOpen(false)}>
                      Proceed to Checkout
                    </Link>
                  </Button>

                  <Button variant="outline" asChild className="w-full">
                    <Link href="/customize" onClick={() => setIsOpen(false)}>
                      Continue Customizing
                    </Link>
                  </Button>
                </div>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Animated message */}
      {message && (
        <div className="fixed top-20 right-5 bg-green-500 text-white px-4 py-2 rounded-md shadow-lg z-50 animate-bounce">
          {message}
        </div>
      )}
    </>
  );
}
