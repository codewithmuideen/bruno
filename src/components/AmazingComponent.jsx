import React from 'react';
import { FaAward, FaSmile, FaTasks } from 'react-icons/fa';
import CountUp from 'react-countup';
import images from '../constants/images'; // Assuming this path is correct

const AmazingComponent = () => {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-white">
      {/* Left Section */}
      <div className="relative w-full lg:w-1/3 bg-gray-900 text-white p-8 md:p-12 flex flex-col justify-between">
        <div className="mb-8 lg:mb-0">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-wide">
            Perfection In Every Step We Take
          </h2>
          <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-md">
            From planning to execution, we ensure perfection in every step we take.
          </p>
        </div>

        <div className="mt-auto pt-8 border-t border-gray-700">
          <p className="text-5xl md:text-6xl font-extrabold">
            <CountUp end={25} duration={3} />+
          </p>
          <p className="text-lg md:text-xl text-gray-300 mt-2">
            Years of Experience
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-2/3 flex flex-col">
        {/* Image Section */}
        <div className="relative flex-grow overflow-hidden">
          <img
            src={images.home}
            alt="Beautifully designed living room"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-30"></div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-8 md:gap-y-0 bg-orange-600 text-white p-8 md:p-12">
          <div className="flex flex-col items-center text-center">
            <FaAward className="text-4xl mb-3 text-white" />
            <p className="text-5xl md:text-6xl font-extrabold">
              <CountUp end={100} duration={3} />
            </p>
            <p className="text-lg md:text-xl mt-2">
              Awards Winning
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <FaSmile className="text-4xl mb-3 text-white" />
            <p className="text-5xl md:text-6xl font-extrabold">
              <CountUp end={450} duration={3} />
            </p>
            <p className="text-lg md:text-xl mt-2">
              Happy Customers
            </p>
          </div>

          <div className="flex flex-col items-center text-center">
            <FaTasks className="text-4xl mb-3 text-white" />
            <p className="text-5xl md:text-6xl font-extrabold">
              <CountUp end={240} duration={3} />
            </p>
            <p className="text-lg md:text-xl mt-2">
              Projects Completed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AmazingComponent;
