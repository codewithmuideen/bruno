import React, { useState } from 'react';
import images from '../constants/images'; // Make sure these paths are correct!
import { FiPlus, FiChevronDown } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const About = () => {
  const faqData = [
    {
      question: 'What types of remodeling services do you offer?',
      answer:
        'We specialize in a comprehensive range of services, including bespoke kitchen and luxurious bathroom remodels, complete basement transformations, expert wall painting, and precision flooring installation. Our goal is to bring your vision to life with exceptional craftsmanship.',
    },
    {
      question: 'Can I choose my own materials and finishes for the project?',
      answer:
        'Absolutely! We believe your home should be a reflection of your unique style. We encourage and guide you in selecting the perfect materials and finishes that align with your aesthetic preferences and budget.',
    },
    {
      question: 'How long does a typical remodeling project take?',
      answer:
        'The duration of each project is highly dependent on its complexity and scope. During our initial consultation, we\'ll provide a detailed, transparent timeline tailored specifically to your project, ensuring clear expectations from start to finish.',
    },
    {
      question: 'How do you ensure cleanliness during the renovation process?',
      answer:
        'Maintaining a clean and safe environment is a top priority. Our team employs meticulous dust containment strategies, uses protective coverings extensively, and performs thorough daily clean-ups to minimize disruption to your home.',
    },
    {
      question: 'Do you offer design consultations?',
      answer:
        'Yes, we offer professional design consultations to help you envision and plan your remodeling project. Our experts will work with you to optimize space, select styles, and finalize every detail before construction begins.',
    },
    {
      question: 'Are your services insured and licensed?',
      answer:
        'Absolutely. We are fully licensed and insured, providing you with complete peace of mind throughout the entire remodeling process. Your home and our team are covered.',
    },
  ];

  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (index) => setOpenFaq(openFaq === index ? null : index);

  return (
    <section className="relative bg-gray-50 overflow-hidden">
      {/* Hero Section */}
      <div className="relative h-[90vh] flex items-center justify-center bg-gradient-to-br from-orange-500 to-red-600 overflow-hidden">
        {/* Modern abstract background shapes */}
        <div className="absolute -top-60 -left-60 w-[800px] h-[800px] bg-white/5 rounded-full filter blur-3xl animate-blob opacity-70"></div>
        <div className="absolute -bottom-60 -right-60 w-[700px] h-[700px] bg-black/5 rounded-full filter blur-3xl animate-blob delay-500 opacity-60"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full filter blur-3xl animate-blob delay-1000 opacity-50"></div>

        <div className="container mx-auto px-6 text-center relative z-10 animate-fade-in-up-delay">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-9xl font-extrabold text-white leading-tight mb-8 drop-shadow-lg tracking-tight">
            Crafting Spaces,<br/> Creating Dreams
          </h1>
          <p className="text-base sm:text-lg md:text-2xl lg:text-3xl text-white/90 max-w-5xl mx-auto drop-shadow-md mb-12 font-light">
            With unparalleled expertise and a passion for perfection, we transform your home into a masterpiece. Experience the difference when exceptional quality meets innovative design.
          </p>
          <Link to="/contact">
            <button className="bg-white text-orange-600 font-extrabold py-3 sm:py-4 px-6 sm:px-14 rounded-full shadow-xl hover:shadow-2xl hover:bg-white/95 transition-all duration-300 text-sm sm:text-base md:text-xl transform hover:-translate-y-1 hover:scale-105 active:scale-95">
              START YOUR PROJECT
            </button>
          </Link>
        </div>

        <div className="absolute inset-0 bg-black/30 mix-blend-overlay"></div>
      </div>

      {/* Modern Introduction/Values Section */}
      <div className="container mx-auto px-6 py-24 md:py-36 text-center animate-fade-in-delay">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-3">OUR PHILOSOPHY</p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-8">
          Where Vision Meets Unrivaled Craftsmanship
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
          <div className="p-6 sm:p-8 bg-white rounded-xl shadow-lg border border-gray-100 transform hover:scale-105 transition-transform duration-300">
            <h4 className="font-bold text-xl sm:text-2xl text-orange-600 mb-3">Innovation</h4>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              Pushing boundaries with cutting-edge designs and smart solutions to elevate your living experience.
            </p>
          </div>
          <div className="p-6 sm:p-8 bg-white rounded-xl shadow-lg border border-gray-100 transform hover:scale-105 transition-transform duration-300 delay-100">
            <h4 className="font-bold text-xl sm:text-2xl text-orange-600 mb-3">Quality</h4>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              Uncompromising standards in every material and every finish, ensuring lasting beauty and durability.
            </p>
          </div>
          <div className="p-6 sm:p-8 bg-white rounded-xl shadow-lg border border-gray-100 transform hover:scale-105 transition-transform duration-300 delay-200">
            <h4 className="font-bold text-xl sm:text-2xl text-orange-600 mb-3">Client Focus</h4>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              Your dreams are our blueprint. We listen, adapt, and build spaces that truly resonate with you.
            </p>
          </div>
        </div>
      </div>

      {/* Whole Home Remodels Section */}
      <div className="container mx-auto px-6 py-20 md:py-32 flex flex-col lg:flex-row items-center justify-between gap-16 animate-fade-in-delay">
        <div className="lg:w-1/2 order-2 lg:order-1 flex justify-center transform hover:scale-105 transition-transform duration-300">
          <img src={images.aboutsvg} alt="Spacious Living Room Remodel" className="max-w-full h-auto rounded-3xl shadow-2xl border-4 border-white" />
        </div>
        <div className="lg:w-1/2 order-1 lg:order-2 lg:pl-12 text-center lg:text-left animate-slide-in-right-delay">
          <p className="text-sm font-semibold text-orange-600 uppercase tracking-wider mb-3">TOTAL TRANSFORMATION</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-8">
            Reimagine Your Entire Home
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-10 leading-relaxed">
            From seamless additions that expand your living space to complete home overhauls that redefine luxury, our experts handle every detail. Experience a cohesive, stunning renovation that breathes new life into every corner of your property.
          </p>
          <Link to="/contact">
            <button className="bg-orange-600 text-white font-bold py-3 sm:py-4 px-6 sm:px-10 rounded-full hover:bg-orange-700 transition-all duration-300 text-sm sm:text-lg transform hover:-translate-y-1 hover:scale-105 active:scale-95 shadow-lg">
              LET'S START REMODELING
            </button>
          </Link>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-gray-100 py-20 md:py-32">
        <div className="container mx-auto px-6 animate-fade-in-delay">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-orange-600 uppercase tracking-widest">YOUR QUESTIONS, ANSWERED</p>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mt-4 leading-tight">Frequently Asked Questions</h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {faqData.map((item, index) => (
              <div
                key={index}
                className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200 cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-orange-300 transform hover:-translate-y-1"
                onClick={() => toggleFaq(index)}
              >
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-base sm:text-lg md:text-xl text-gray-900">{item.question}</h4>
                  <FiChevronDown
                    className={`text-orange-600 text-xl sm:text-2xl transform transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`}
                  />
                </div>
                {openFaq === index && (
                  <p className="text-gray-700 mt-4 text-sm sm:text-base leading-relaxed animate-fade-in-down">
                    {item.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Remaining sections (Remodeling Gateway, Projects Gallery) */}
      {/* Adjust button text sizes for mobile */}
      <div className="container mx-auto px-6 py-20 md:py-32 flex flex-col lg:flex-row bg-white rounded-3xl shadow-3xl overflow-hidden my-16 animate-fade-in-delay">
        <div className="lg:w-1/2 p-6 sm:p-8 lg:p-12 flex flex-col justify-center text-center lg:text-left animate-slide-in-left-delay">
          <p className="text-sm font-semibold text-orange-600 uppercase tracking-wider mb-3">ELEVATE YOUR LIFESTYLE</p>
          <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-8">
            Your Gateway to a Stunning Transformation
          </h3>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-10 leading-relaxed">
            Remodeling isn't just about changing walls; it's about unlocking your home's full potential, crafting spaces that inspire, and perfectly aligning with your refined style and aesthetic preferences. Let's design your future.
          </p>
          <Link to="/book-appointment">
            <button className="bg-orange-600 text-white font-bold py-3 sm:py-4 px-6 sm:px-10 rounded-full hover:bg-orange-700 transition-all duration-300 self-center lg:self-start text-sm sm:text-lg md:text-lg transform hover:-translate-y-1 hover:scale-105 active:scale-95 shadow-lg">
              BOOK A CONSULTATION
            </button>
          </Link>
        </div>
        <div className="lg:w-1/2 mt-10 lg:mt-0">
          <img src={images.aboutme} alt="Luxury Kitchen Remodel" className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500 rounded-3xl" />
        </div>
      </div>

      <div className="bg-gray-900 py-20 md:py-32">
        <div className="container mx-auto px-6 text-center animate-fade-in-delay">
          <p className="text-sm font-semibold text-orange-400 uppercase tracking-widest mb-3">OUR LATEST WORK</p>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-16 leading-tight">Inspiring Transformations</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {[images.gallary1, images.gallary2, images.gallary3].map((img, idx) => (
              <div key={idx} className="relative overflow-hidden rounded-3xl shadow-xl group cursor-pointer transform hover:-translate-y-2 transition-transform duration-300">
                <img
                  src={img}
                  alt={`Gallery Project ${idx + 1}`}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-115"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h4 className="text-white text-xl font-bold">Project Name {idx + 1}</h4>
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <FiPlus className="text-white text-5xl opacity-80 group-hover:opacity-100 transform group-hover:scale-125 transition-all duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
