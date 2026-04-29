import React from 'react';
import { ArrowRight } from 'lucide-react';

const DigitSection = () => {
  return (
    <section 
      className="relative mt-[60px] lg:mt-[60px] pt-0 lg:pt-10"
      style={{ 
        backgroundImage: "url('https://egov.org.in/wp-content/themes/egov/assets/images/digit-blue-bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl relative z-10 px-0 lg:px-4">
        <div className="flex flex-col lg:flex-row items-stretch">
          <div className="w-full lg:w-1/2 py-10 lg:py-12 flex flex-col justify-center text-white lg:pr-12 text-left" data-aos="fade-right">
            <img 
              src="https://egov-website-content.s3.ap-south-1.amazonaws.com/wp-content/uploads/2025/10/digit-n.png" 
              alt="DIGIT by eGov Foundation" 
              className="mb-4 mt-0 lg:mt-10 h-[45px] w-auto object-contain object-left"
            />
            
            <h3 className="text-lg lg:text-xl font-light mb-2 leading-tight">Our open source</h3>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">technology-for-good<br/>platform</h3>
            
            <p className="mb-8 text-white/90 text-base leading-relaxed lg:pr-8 max-w-[500px] mx-auto lg:mx-0">
              DIGIT, short for Digital Infrastructure for Governance, Inclusion and Transformation is eGov's open-source platform with reusable building blocks and shared data registries that can be used to build solutions in multiple sectors.
            </p>
            
            <a href="#" className="bg-white hover:bg-gray-50 text-gray-900 rounded-full px-8 py-3 font-bold inline-flex items-center justify-center lg:justify-start gap-2 mb-0 lg:mb-10 hover-lift w-fit mx-auto lg:mx-0 transition-all duration-300">
              Explore the platform <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          
          <div className="w-full lg:w-1/2 relative text-center lg:text-right flex items-end justify-center lg:justify-end mt-auto z-10" data-aos="fade-left" data-aos-delay="200">
            <img 
              src="https://egov-website-content.s3.ap-south-1.amazonaws.com/wp-content/uploads/2025/12/22154549/DIGIT-Image-Only.png" 
              alt="Woman using DIGIT" 
              className="w-auto max-w-full lg:max-h-[850px] max-h-[400px] object-contain object-bottom -mt-[60px] lg:-mt-[120px] mb-0 lg:-mb-[1px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitSection;
