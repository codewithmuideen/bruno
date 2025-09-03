import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import images from '../constants/images'; // Your logo

const Navbar = () => {
  const [nav, setNav] = useState(false);

  const handleNav = () => setNav(!nav);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Book Appointment', path: '/book-appointment' },
  ];

  return (
   <div className="w-full h-20 flex justify-between items-center px-4 md:px-16 bg-white text-gray-700 shadow-md fixed top-0 left-0 z-50">
   {/* Logo */}
      <div className="flex items-center">
        <Link to="/">
          <img
            src={images.logod}
            alt="Bruno Customs Remodeling LLC"
            className="h-10 w-auto md:h-12 lg:h-14"
          />
        </Link>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex">
        {navLinks.map((link) => (
          <li
            key={link.name}
            className="p-4 hover:text-orange-600 transition-colors duration-300"
          >
            <Link
              to={link.path}
              className={link.name === 'Home' ? 'text-orange-600 font-semibold' : ''}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile Icon */}
      <div onClick={handleNav} className="md:hidden cursor-pointer z-50">
        {nav ? (
          <FaTimes size={25} className="text-gray-700" />
        ) : (
          <FaBars size={25} className="text-gray-700" />
        )}
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen transform ${
          nav ? 'translate-x-0' : '-translate-x-full'
        } transition-transform duration-500 ease-in-out z-40 bg-orange-100 text-gray-900`}
      >
        <ul className="flex flex-col items-start justify-start px-6 sm:px-8 pt-24 space-y-6">
          {navLinks.map((link) => (
            <li key={link.name} className="text-2xl hover:text-orange-600 w-full">
              <Link
                onClick={handleNav}
                to={link.path}
                className={link.name === 'Home' ? 'text-orange-600 font-semibold' : ''}
              >
                {link.name}
              </Link>
            </li>
          ))}

          {/* Contact Info */}
          <li className="pt-8 text-lg w-full">
            <p className="font-bold mb-1">Phone:</p>
            <a href="tel:+12058257546" className="text-orange-600 hover:underline">
              +1 (219) 545-1385
            </a>
          </li>
          <li className="pt-4 text-lg w-full">
            <p className="font-bold mb-1">Email:</p>
            <a style={{fontSize:'16px'}}
              href="mailto:info@brunocustomsremodelingllc.com"
              className="text-orange-600 hover:underline"
            >
              info@brunocustomsremodelingllc.com
            </a>
          </li>
          <li className="pt-4 text-lg w-full">
            <p className="font-bold mb-1">Physical address:</p>
            <p>9508 Saric Dr, Highland, IN 46322</p>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
