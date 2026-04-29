import React from 'react';
import { MessageCircle, Share2, Briefcase, Video, ChevronRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-gray-200">
      <div className="bg-gray-50 pt-20 pb-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-6">
            
            <div className="lg:col-span-4 text-center lg:text-left pr-0 lg:pr-12">
              <img 
                src="https://egov-website-content.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/08/25123706/eGov-Foundation.png" 
                alt="eGOV Logo" 
                className="mb-8 mx-auto lg:mx-0 h-[40px] w-auto"
              />
              <p className="text-sm text-gray-500 mb-8 leading-loose lg:pr-8">
                Building a digital future where<br className="hidden lg:block"/>
                every citizen can access, engage,<br className="hidden lg:block"/>
                and succeed.
              </p>
              <div className="flex gap-4 justify-center lg:justify-start">
                <a href="#" className="text-gray-400 hover:text-[#0d82fa] transition-colors"><MessageCircle className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-[#0d82fa] transition-colors"><Share2 className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-[#0d82fa] transition-colors"><Briefcase className="w-5 h-5" /></a>
                <a href="#" className="text-gray-400 hover:text-[#0d82fa] transition-colors"><Video className="w-5 h-5" /></a>
              </div>
            </div>
            
            <div className="lg:col-span-2 col-span-1 md:col-span-1 text-center lg:text-left">
              <h6 className="font-bold mb-6 text-gray-900 text-base">Quick Links</h6>
              <ul className="text-sm flex flex-col gap-4 items-center lg:items-start">
                <li><a href="#" className="text-gray-500 hover:text-[#0d82fa] transition-colors">Home</a></li>
                <li><a href="#" className="text-gray-500 hover:text-[#0d82fa] transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-500 hover:text-[#0d82fa] transition-colors">Services</a></li>
              </ul>
            </div>
            
            <div className="lg:col-span-2 col-span-1 md:col-span-1 text-center lg:text-left">
              <h6 className="font-bold mb-6 text-gray-900 text-base hidden md:block">&nbsp;</h6>
              <ul className="text-sm flex flex-col gap-4 items-center lg:items-start md:mt-0">
                <li><a href="#" className="text-gray-500 hover:text-[#0d82fa] transition-colors">Initiatives</a></li>
                <li><a href="#" className="text-gray-500 hover:text-[#0d82fa] transition-colors">Partners</a></li>
                <li><a href="#" className="text-gray-500 hover:text-[#0d82fa] transition-colors">Contact Us</a></li>
              </ul>
            </div>
            
            <div className="lg:col-span-4 text-center lg:text-left">
              <h6 className="font-bold mb-5 text-gray-900 text-base">Subscribe Now</h6>
              <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                Stay updated with the latest news,<br className="hidden lg:block"/>
                initiatives & more.
              </p>
              <form className="flex bg-white rounded-full p-1 border border-gray-200 shadow-sm items-center mx-auto lg:mx-0 max-w-[350px]">
                <input 
                  type="email" 
                  className="w-full bg-transparent border-0 px-4 text-sm text-gray-600 focus:outline-none focus:ring-0 placeholder-gray-400" 
                  placeholder="Enter your email" 
                  required 
                />
                <button 
                  type="submit" 
                  className="rounded-full w-9 h-9 flex items-center justify-center shrink-0 bg-[#ff8c00] hover:bg-[#e67e00] transition-colors"
                >
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </div>
      
      <div className="bg-[#0076c8] py-6">
        <div className="container mx-auto px-4 flex flex-col items-center">
          <p className="mb-4 text-sm text-white/75 text-center text-[0.85rem]">&copy; 2024 eGov Foundation. All rights reserved.</p>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
            <a href="#" className="text-white/75 hover:text-white transition-colors text-[0.85rem]">Privacy Policy</a>
            <span className="text-white/50 hidden md:inline">|</span>
            <a href="#" className="text-white/75 hover:text-white transition-colors text-[0.85rem]">Terms of Use</a>
            <span className="text-white/50 hidden md:inline">|</span>
            <a href="#" className="text-white/75 hover:text-white transition-colors text-[0.85rem]">Accessibility</a>
          </div>
        </div>
      </div>
      
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-30 text-[80px] text-black/5 pointer-events-none select-none z-[9999] font-bold">
        Made by Saurav Singh
      </div>
    </footer>
  );
};

export default Footer;
