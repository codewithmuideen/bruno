import React from 'react';
import images from '../constants/images';
import { Link } from 'react-router-dom';
const RenovationHero = () => {
  return (
    <div className="bg-orange-600 py-16 md:py-24 lg:py-32 flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Section - Text and Button */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-8">
            Are you looking to make your renovation dreams a reality?
          </h2>
          <Link to="/contact">
          <button className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition duration-300 ease-in-out shadow-lg">
            GET STARTED
          </button>
          </Link>
        </div>

        {/* Right Section - Image */}
        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src={images.brush}
            alt="Paint brushes and roller on a painted surface"
            className="max-w-full h-auto rounded-lg shadow-xl object-cover"
            style={{ maxHeight: '400px', width: 'auto' }} // Adjust max-height as needed
          />
        </div>
      </div>
    </div>
  );
};

export default RenovationHero;