import Image from "next/image";
import { serviceImages } from "@/app/assets/data/feedbackdata.js";

export default function Services() {
  return (
    <section className="bg-white pt-0 pb-12 md:pb-16 mt-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
        {/* <div className="text-start mb-10">
          <p className="text-2xl sm:text-3xl md:text-4xl font-poppins font-light text-white leading-snug">
            <span className="font-semibold bg-gradient-to-r from-black to-black bg-clip-text text-transparent">
              Performance meets style
            </span>{" "}
            — loved by athletes worldwide.
          </p>
        </div> */}

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {serviceImages.map((item, index) => (
            <div
              key={index}
              className="relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition h-90"
            >
              <Image
                src={item.src}
                alt={item.title}
                width={400}
                height={250}
                className="w-full h-90 sm:h-60 md:h-64 object-cover rounded-t-xl block"
              />

              {/* White Card at Bottom Center */}
              <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 bg-white shadow-lg rounded-xl p-3 sm:p-4 w-11/12 max-w-sm text-start">
                <h3 className="text-sm sm:text-base font-poppins font-semibold text-gray-800">
                  {item.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  {item.title}
                </p>
                <p className="text-[11px] sm:text-xs text-gray-500 mt-2 italic">
                  "{item.review}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
