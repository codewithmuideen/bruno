import React from 'react';
import { Link } from 'react-router-dom';
import images from '../constants/images';

const Hero = () => {
  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-br from-orange-50 via-white to-orange-100">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between relative z-10">
        
        {/* Left Column: Text */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left md:w-1/2 px-6 lg:px-12 pt-28 md:pt-0">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight mb-6">
            Making your{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-red-500">
              vision
            </span>
            <br />
            become a{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-red-500">
              reality
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-700/90 mb-8 max-w-md leading-relaxed">
            We transform ideas into stunning spaces with craftsmanship, creativity, and style.
          </p>
          <Link
            to="/contact"
            className="px-8 sm:px-10 py-3 sm:py-4 rounded-md bg-black text-white font-semibold shadow-lg hover:bg-gray-900 hover:scale-105 transition-all duration-300"
          >
            GET STARTED
          </Link>
        </div>

        {/* Right Column: Hero Image */}
        <div className="md:w-1/2 flex justify-center md:justify-end relative mt-10 md:mt-0">
          <div className="relative shadow-2xl overflow-hidden group w-full h-full">
            <img
              src={images.hero}
              alt="Workers remodeling, looking at flooring samples"
              className="object-cover w-full h-full max-h-[650px] md:max-h-screen md:rounded-none"
            />
            {/* Subtle Overlay for contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
