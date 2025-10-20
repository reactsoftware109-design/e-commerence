"use client";
import { useEffect } from "react";

export function Toast({ message, show, onHide, position = "top-right" }) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onHide();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [show, onHide]);

  if (!show) return null;

  const positions = {
    "top-right": "top-5 right-5",
    "top-center": "top-5 left-1/2 -translate-x-1/2",
    "bottom-center": "bottom-5 left-1/2 -translate-x-1/2",
  };

  return (
    <div
      className={`fixed ${positions[position]} bg-yellow-400 text-gray-900 
                  px-4 py-2 rounded-lg shadow-md font-medium animate-fadeIn`}
    >
      {message}
    </div>
  );
}
