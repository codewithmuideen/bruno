import React from "react";
import {
  ShieldCheck,
  Hammer,
  PaintRoller,
  Layers,
  Ruler,
} from "lucide-react"; // modern icons

const ServicesSection = () => {
  return (
    <div className="font-sans bg-white pb-12">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-700 text-white p-8 md:p-12 flex items-center rounded-b-3xl shadow-lg">
        <div className="mr-4 bg-white/20 p-3 rounded-full">
          <ShieldCheck className="h-10 w-10 md:h-12 md:w-12 text-white" />
        </div>
        <div>
          <h2 className="text-2xl md:text-4xl font-extrabold leading-tight">
            Quality. Safety. Reliability.
          </h2>
          <p className="text-lg md:text-xl mt-1 opacity-90">Always.</p>
        </div>
      </div>

      {/* Services Section */}
      <div className="flex flex-col lg:flex-row mt-10 md:mt-16 max-w-7xl mx-auto">
        {/* Left Section - Guarantee */}
        <div className="bg-orange-50 p-8 md:p-12 lg:w-1/3 flex flex-col justify-center rounded-2xl shadow-lg">
          <h3 className="text-3xl md:text-4xl font-bold leading-snug text-gray-900">
            All Services <br /> Backed by <span className="text-orange-600">Guarantee</span>
          </h3>
          <p className="mt-4 md:mt-6 text-base md:text-lg text-gray-700">
            We ensure complete peace of mind by providing a written guarantee
            for all our services. Your satisfaction and safety come first.
          </p>
        </div>

        {/* Right Section - Services Grid */}
        <div className="lg:w-2/3 p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Service Card 1 */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition">
            <div className="flex items-start">
              <span className="mr-4 p-3 bg-orange-100 rounded-full text-orange-600">
                <Hammer className="h-8 w-8" />
              </span>
              <div>
                <h4 className="text-xl font-semibold mb-2 text-gray-900">
                  Basement Remodel
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Enhance aesthetics, improve lighting, and ensure proper
                  insulation while prioritizing safety and comfort.
                </p>
              </div>
            </div>
          </div>

          {/* Service Card 2 */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition">
            <div className="flex items-start">
              <span className="mr-4 p-3 bg-orange-100 rounded-full text-orange-600">
                <Ruler className="h-8 w-8" />
              </span>
              <div>
                <h4 className="text-xl font-semibold mb-2 text-gray-900">
                  Tile Installation
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Transform your space with expert tile installation that blends
                  precision, durability, and modern style.
                </p>
              </div>
            </div>
          </div>

          {/* Service Card 3 */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition">
            <div className="flex items-start">
              <span className="mr-4 p-3 bg-orange-100 rounded-full text-orange-600">
                <PaintRoller className="h-8 w-8" />
              </span>
              <div>
                <h4 className="text-xl font-semibold mb-2 text-gray-900">
                  Wall Painting
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Elevate your home with affordable wall painting services that
                  bring freshness and stylish transformation.
                </p>
              </div>
            </div>
          </div>

          {/* Service Card 4 */}
          <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition">
            <div className="flex items-start">
              <span className="mr-4 p-3 bg-orange-100 rounded-full text-orange-600">
                <Layers className="h-8 w-8" />
              </span>
              <div>
                <h4 className="text-xl font-semibold mb-2 text-gray-900">
                  Flooring Installation
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Upgrade your space with durable flooring solutions that combine
                  beauty, strength, and long-lasting value.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
