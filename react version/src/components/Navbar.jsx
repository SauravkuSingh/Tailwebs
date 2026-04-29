import React, { useState } from 'react';
import { Search, Menu, X, Grip } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="bg-white sticky top-0 z-50 py-0 shadow-sm border-b border-black/5">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <a href="#" className="flex-shrink-0 flex items-center py-3">
            <img 
              src="https://egov-website-content.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/08/25123706/eGov-Foundation.png" 
              alt="eGOV Logo" 
              className="h-[35px] w-auto"
            />
          </a>

          {/* Mobile menu button & search */}
          <div className="flex items-center xl:hidden space-x-2">
            <button className="text-gray-800 p-2">
              <Search className="h-5 w-5" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 p-2 focus:outline-none"
            >
              {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center flex-1 justify-end">
            <div className="flex items-center space-x-1 lg:space-x-2">
              <a href="#" className="px-3 py-2 text-sm font-bold text-primary border-b-2 border-primary">Home</a>
              <a href="#" className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors">About Us</a>
              <a href="#" className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors">Services</a>
              <a href="#" className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors">Initiatives</a>
              <a href="#" className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors">Partners</a>
              <a href="#" className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors">Resources</a>
              <a href="#" className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors">News</a>
              <a href="#" className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors">Contact Us</a>
              
              {/* Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors flex items-center"
                >
                  English
                  <svg className="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-32 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-100">
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Hindi</a>
                  </div>
                )}
              </div>
            </div>

            {/* Desktop Icons */}
            <div className="flex items-center ml-6 space-x-4 border-l border-gray-200 pl-6">
              <button className="text-gray-800 hover:text-primary transition-colors">
                <Search className="h-5 w-5" />
              </button>
              <button className="text-gray-800 hover:text-primary transition-colors">
                <Grip className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="xl:hidden bg-white shadow-xl rounded-b-2xl absolute w-full pb-4">
          <div className="px-4 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-3 text-base font-bold text-primary border-b border-gray-100">Home</a>
            <a href="#" className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-50 border-b border-gray-100">About Us</a>
            <a href="#" className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-50 border-b border-gray-100">Services</a>
            <a href="#" className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-50 border-b border-gray-100">Initiatives</a>
            <a href="#" className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-50 border-b border-gray-100">Partners</a>
            <a href="#" className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-50 border-b border-gray-100">Resources</a>
            <a href="#" className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-50 border-b border-gray-100">News</a>
            <a href="#" className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-primary hover:bg-gray-50 border-b border-gray-100">Contact Us</a>
            <div className="px-3 py-3 border-b border-gray-100">
              <span className="block text-base font-medium text-gray-600 mb-2">Language</span>
              <div className="flex space-x-2">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-md text-sm font-medium">English</span>
                <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-md text-sm font-medium">Hindi</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
