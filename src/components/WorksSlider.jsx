import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// Import images from constants
import images from "../constants/images";

export default function WorksSlider() {
  const slides = [
    images.slide1,
    images.slide2,
    images.slide3,
    images.slide4,
    images.slide5,
    images.slide6,
  ];

  return (
    <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Heading */}
        <h2 className="text-center text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Our Works
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
          We take pride in delivering high-quality, creative, and impactful projects 
          that bring ideas to life. Explore some of our best works below.
        </p>

        {/* Swiper */}
        <Swiper
          modules={[Pagination, Autoplay]}
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="rounded-2xl shadow-lg"
        >
          {slides.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="overflow-hidden rounded-2xl group relative">
                <img
                  src={src}
                  alt={`Work ${index + 1}`}
                  className="w-full h-80 object-cover transform group-hover:scale-110 transition duration-500"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
