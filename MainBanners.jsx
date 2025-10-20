"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { homeCarouselItems } from "@/app/assets/data/Carousel.js";

export default function MainBanners() {
  const plugin = useRef(Autoplay({ delay: 3000, stopOnInteraction: true }));
  const [api, setApi] = useState(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      plugins={[plugin.current]}
      className="w-full relative"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
    >
      <CarouselContent>
        {homeCarouselItems.map((item, index) => (
          <CarouselItem key={index}>
            <div className="w-full aspect-[2.7917] relative">
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  priority={index === 0} // preload first image
                />
              </a>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      {/* Navigation buttons */}
      <CarouselPrevious className="absolute top-1/2 left-2 -translate-y-1/2 z-10 bg-black text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
        <ChevronLeft className="w-6 h-6" />
      </CarouselPrevious>

      <CarouselNext className="absolute top-1/2 right-2 -translate-y-1/2 z-10 bg-black text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
        <ChevronRight className="w-6 h-6" />
      </CarouselNext>

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2 absolute bottom-2 left-1/2 -translate-x-1/2 z-10">
        {homeCarouselItems.map((_, index) => (
          <button
            key={index}
            onClick={() => api && api.scrollTo(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              current === index
                ? "bg-white opacity-100 ring-1 ring-black"
                : "bg-black opacity-50 hover:opacity-80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </Carousel>
  );
}
