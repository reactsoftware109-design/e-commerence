"use client";

import { useRef } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import UniformCard from "@/app/componets/SalePage.jsx";
import uniforms from "@/app/assets/data/saleProducts.js";

export default function UniformCarousel() {
  const carouselRef = useRef(null);

  return (
    <section className="w-full bg-gray-50 py-8 ">
      {/* py-8 use kiya gaya hai taake equal top & bottom spacing ho */}
      <div className="relative w-full  mx-auto">
        <Carousel ref={carouselRef} className="w-full px-6">
          <CarouselContent className="gap-12 -ml-6">
            {uniforms.map((item, index) => (
              <CarouselItem
                key={index}
                className="basis-[85%] sm:basis-[45%] md:basis-[30%] lg:basis-[22%] pl-6"
              >
                <div className="h-full">
                  <UniformCard uniform={item} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Previous Button */}
          <CarouselPrevious className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/80 text-white hover:bg-white hover:text-black transition w-10 h-10 rounded-full flex items-center justify-center z-10 shadow-md">
            {"<"}
          </CarouselPrevious>

          {/* Next Button */}
          <CarouselNext className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/80 text-white hover:bg-white hover:text-black transition w-10 h-10 rounded-full flex items-center justify-center z-10 shadow-md">
            {">"}
          </CarouselNext>
        </Carousel>
      </div>
    </section>
  );
}
