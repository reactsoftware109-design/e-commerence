"use client";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { useState } from "react";
import { communityImages } from "@/app/assets/data/communityImages";

// Define social icons with labels
const socialIcons = [
  { Icon: FaFacebookF, label: "Facebook" },
  { Icon: FaInstagram, label: "Instagram" },
  { Icon: FaTwitter, label: "Twitter" },
  { Icon: FaYoutube, label: "YouTube" },
];

export default function CommunitySection() {
  const [visibleCount, setVisibleCount] = useState(8);
  const hasMoreImages = visibleCount < communityImages.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  return (
    <section className="bg-white text-black py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Social Media Links */}
        <div className="flex justify-center gap-6 mb-8">
          {socialIcons.map(({ Icon, label }, index) => (
            <a
              key={index}
              href="#"
              aria-label={`Visit our ${label} page`}
              className="p-3 bg-green-600 hover:bg-black text-white hover:text-green-400 transition duration-300 rounded-full"
            >
              <Icon className="text-xl" />
            </a>
          ))}
        </div>

        {/* Heading */}
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Join Our <span className="text-green-600">MARCHASPORT</span>{" "}
            Community
          </h2>
          <p className="text-gray-700">
            From training to game day — tag{" "}
            <span className="font-semibold text-green-600">@marchasport</span>{" "}
            and showcase your style to the world.
          </p>
        </div>

        {/* Gallery Images */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-10">
          {communityImages.slice(0, visibleCount).map((photo) => (
            <div
              key={photo.id}
              className="relative w-full h-60 bg-gray-200 overflow-hidden hover:opacity-90 transition rounded-lg"
            >
              <Image
                src={photo.image}
                alt={photo.alt} // Ensure this is descriptive
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                className="object-cover"
                placeholder="blur" // Consider adding blurDataURL for remote images
              />
            </div>
          ))}
        </div>

        {/* Load More Button */}
        <div className="flex justify-center">
          <button
            onClick={handleLoadMore}
            disabled={!hasMoreImages}
            className="px-8 py-3 bg-green-600 text-white font-medium hover:bg-black hover:text-green-400 disabled:bg-gray-400 disabled:cursor-not-allowed transition rounded-md"
          >
            {hasMoreImages ? "Load More" : "All Images Loaded"}
          </button>
        </div>
      </div>
    </section>
  );
}
