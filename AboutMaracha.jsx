"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SportsImage from "@/app/assets/images/sale/00000.jpg";

export default function PerformanceSection() {
  return (
    <section className="bg-gradient-to-br from-gray-50 to-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Left: Image with subtle animation */}
          <div className="flex-1 flex justify-center lg:justify-start">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <Image
                src={SportsImage}
                alt="Athlete wearing Marcha Sport performance gear"
                width={600}
                height={400}
                className="rounded-3xl shadow-2xl object-cover w-full max-w-md lg:max-w-lg hover:scale-105 transition-transform duration-300"
                priority
              />
              {/* Optional: Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-green-500 rounded-full opacity-20 -z-10"></div>
            </motion.div>
          </div>

          {/* Right: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 text-center lg:text-left space-y-4 lg:space-y-6"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
              Trusted by Athletes Worldwide
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              Elevate Your{" "}
              <span className="text-green-600 font-extrabold">Performance</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              At{" "}
              <span className="font-semibold text-gray-900">Marcha Sport</span>,
              we craft premium sportswear engineered for champions. From custom
              team uniforms to high-performance training gear — experience
              unmatched comfort, durability, and style.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                </div>
                <span className="font-medium">Custom Team Uniforms</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                </div>
                <span className="font-medium">3D Design Preview</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                </div>
                <span className="font-medium">Premium Materials</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                </div>
                <span className="font-medium">Fast Delivery</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link href="/componets/Sportsware">
                <button className="px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5">
                  Explore Collection
                </button>
              </Link>

              
            </div>

            {/* Trust indicators */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2 text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1.5">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-5 h-5 bg-gray-300 rounded-full border-2 border-white"
                    ></div>
                  ))}
                </div>
                <span className="font-medium">500+ Teams Trust Us</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-yellow-400">⭐️⭐️⭐️⭐️⭐️</span>
                <span className="font-medium">4.9/5 Rating</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
