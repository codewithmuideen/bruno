import React from 'react';
import { CheckCircle2, Lightbulb, ClipboardList, HardHat, Paintbrush, Sparkles } from 'lucide-react';
import images from '../constants/images'; // Assuming this path is correct
import { Link } from 'react-router-dom';
const Services = () => {
  return (
    <div className="font-sans antialiased text-gray-800">
      {/* Hero Section */}
      <section className="relative bg-orange-600 py-20 lg:py-0 lg:h-[60vh] flex items-center">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white lg:py-20">
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-4">
              Your Favourite Home Services Partner
            </h1>
            <p className="text-lg mb-8">
              Your trusted partner in creating a beautiful and functional home. We provide comprehensive solutions for all your home improvement needs.
            </p>
          <Link to="/contact">
            <button className="bg-white text-orange-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition duration-300">
              GET STARTED
            </button>
          </Link>
          </div>
          <div className="bg-orange-50 p-8 rounded-lg shadow-lg">
            <ul className="space-y-6">
              <li className="flex items-start">
                <CheckCircle2 className="text-orange-600 mr-3 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-lg font-semibold">Delivering top-quality in every project</h3>
                  <p className="text-gray-600 text-sm">We ensure meticulous attention to detail and high-quality craftsmanship.</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-orange-600 mr-3 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-lg font-semibold">Clear communication and honest pricing</h3>
                  <p className="text-gray-600 text-sm">Transparency in every step, no hidden costs.</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-orange-600 mr-3 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-lg font-semibold">Prioritizing client satisfaction</h3>
                  <p className="text-gray-600 text-sm">Your happiness is our ultimate goal.</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-orange-600 mr-3 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-lg font-semibold">Using eco-friendly materials and methods to create long-lasting results</h3>
                  <p className="text-gray-600 text-sm">Sustainable choices for a better home and planet.</p>
                </div>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-orange-600 mr-3 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="text-lg font-semibold">Always punctual, reliable, and committed to delivering projects on schedule, and on budget</h3>
                  <p className="text-gray-600 text-sm">Timely completion without compromising quality.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quality Section */}
      <section className="relative py-16 lg:py-24 bg-gray-100 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${images.background})`, opacity: 0.2 }}></div>
        <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-10 lg:mb-0">
            <img src={images.team1} alt="Paint brush" className="w-full h-auto rounded-lg shadow-lg" />
          </div>
          <div className="lg:w-1/2 lg:pl-16 text-center lg:text-left">
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
              We Deliver The <br /> Quality You Deserve
            </h2>
            <Link to="/contact">
            <button className="bg-orange-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-orange-700 transition duration-300">
              CONTACT US NOW
            </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Proven Process Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Our Proven & Step Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <span className="bg-orange-100 text-orange-600 p-4 rounded-full mb-4">
                <Lightbulb size={32} />
              </span>
              <h3 className="text-xl font-semibold mb-2">#1 Initial Consultation</h3>
              <p className="text-gray-600 text-center">
                We start with an obligation-free initial consultation, where we listen to your ideas and provide expert advice.
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <span className="bg-orange-100 text-orange-600 p-4 rounded-full mb-4">
                <ClipboardList size={32} />
              </span>
              <h3 className="text-xl font-semibold mb-2">#2 Concept & Feasibility</h3>
              <p className="text-gray-600 text-center">
                We work with you to develop concepts, discuss design and technology, and assess the feasibility of your projects.
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <span className="bg-orange-100 text-orange-600 p-4 rounded-full mb-4">
                <CheckCircle2 size={32} />
              </span>
              <h3 className="text-xl font-semibold mb-2">#3 Planning & Costing</h3>
              <p className="text-gray-600 text-center">
                With comprehensive planning and costing, we ensure your project stays on track, within budget, and meets expectations.
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <span className="bg-orange-100 text-orange-600 p-4 rounded-full mb-4">
                <HardHat size={32} />
              </span>
              <h3 className="text-xl font-semibold mb-2">#4 Construction Stage</h3>
              <p className="text-gray-600 text-center">
                Execute the project seamlessly with our expert management, ensuring the highest standards of quality and efficiency.
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <span className="bg-orange-100 text-orange-600 p-4 rounded-full mb-4">
                <Paintbrush size={32} />
              </span>
              <h3 className="text-xl font-semibold mb-2">#5 Finishing Touches</h3>
              <p className="text-gray-600 text-center">
                We add the final touches, including meticulous finishing touches, ensuring every detail of your project is perfect.
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <span className="bg-orange-100 text-orange-600 p-4 rounded-full mb-4">
                <Sparkles size={32} />
              </span>
              <h3 className="text-xl font-semibold mb-2">#6 Cleaning & Decoration</h3>
              <p className="text-gray-600 text-center">
                Final clean-up and decoration, showcasing your stylish design and preparing your space for immediate use.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="relative bg-cover bg-center py-20 lg:py-40" style={{ backgroundImage: `url(${images.videobg})` }}>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Making your vision <br /> become a reality
          </h2>
          <button className="flex items-center justify-center mx-auto w-16 h-16 bg-white bg-opacity-30 rounded-full hover:bg-opacity-50 transition-colors duration-300">
            <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.043A1 1 0 008 8v4a1 1 0 001.555.957l3.5-2a1 1 0 000-1.914l-3.5-2z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-orange-600 text-white p-8 flex items-center justify-center rounded-lg shadow-lg">
            <h3 className="text-3xl font-bold">Our Services</h3>
          </div>
          <div className="relative overflow-hidden rounded-lg shadow-lg group">
            <img src={images.team1} alt="Painting The Walls" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h4 className="text-white text-xl font-semibold">Painting The Walls</h4>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg shadow-lg group">
            <img src={images.team3} alt="Interior Renovation" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h4 className="text-white text-xl font-semibold">Interior Renovation</h4>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg shadow-lg group">
            <img src={images.team4} alt="Home Wide" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h4 className="text-white text-xl font-semibold">Home Wide</h4>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg shadow-lg group">
            <img src={images.team5} alt="Case Installation" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h4 className="text-white text-xl font-semibold">Case Installation</h4>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg shadow-lg group">
            <img src={images.team6} alt="Roof Extensions" className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <h4 className="text-white text-xl font-semibold">Roof Extensions</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-gray-800 py-16">
        <div className="container mx-auto px-6 text-center text-white">
          <span className="text-orange-600 mb-4 inline-block">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square-more"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/></svg>
          </span>
          <h2 className="text-3xl font-bold mb-6">Talk to a renovation consultant today</h2>
         <Link to="/contact">
          <button className="bg-orange-600 text-white px-8 py-3 rounded-md font-semibold hover:bg-orange-700 transition duration-300">
            GET IN TOUCH
          </button>
         </Link>
        </div>
      </section>

      {/* Project Mind Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="lg:order-2">
            <img src={images.house} alt="Modern kitchen" className="w-full h-auto rounded-lg shadow-lg" />
          </div>
          <div className="lg:order-1 text-center lg:text-left">
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
              You Have a Project In Mind
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Let's discuss your vision and turn it into a beautiful reality. Our experts are ready to guide you through every step.
            </p>
           <Link to="/book-appointment">
            <button className="bg-gray-800 text-white px-8 py-3 rounded-md font-semibold hover:bg-gray-700 transition duration-300">
              BOOK AN APPOINTMENT
            </button>
           </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;