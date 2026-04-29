import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-[auto] lg:min-h-[90vh] bg-white flex flex-col lg:flex-row items-center overflow-hidden py-12 lg:py-0">
      {/* Background Image mapped to tailwind classes for responsiveness */}
      <div 
        className="relative lg:absolute top-0 right-0 w-full lg:w-[65%] xl:w-[80%] h-[350px] sm:h-[280px] lg:h-full bg-contain xl:bg-cover bg-center lg:bg-right bg-no-repeat z-10 pointer-events-none -mb-5 lg:mb-0 order-1 lg:order-none"
        style={{ backgroundImage: "url('https://egov-website-content.s3.ap-south-1.amazonaws.com/wp-content/uploads/2025/12/22121932/New-Home-Page-Banner-Image.png')" }}
      ></div>
      
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl relative h-full order-2 lg:order-none z-20">
        <div className="flex h-full items-center">
          <div className="w-full lg:w-1/2 xl:pl-[7rem] lg:pl-16 md:pl-6 px-4 lg:px-0">
            <div className="py-8 lg:py-16 max-w-[600px]">
              <h1 className="text-[2.2rem] sm:text-[1.8rem] md:text-[2.5rem] lg:text-[3.2rem] xl:text-[3.5rem] text-[#002b5e] font-normal leading-[1.15] tracking-[-1px] mb-0" data-aos="fade-up" data-aos-delay="100">
                20 years of digital<br className="hidden sm:block" />
                transformation in<br className="hidden sm:block" />
                public service delivery<br className="hidden sm:block" />
                <span className="relative z-10 font-bold text-[2.4rem] sm:text-[2rem] md:text-[2.8rem] lg:text-[3.5rem] xl:text-[4rem] inline-block mt-1 text-[#002b5e] px-1 after:content-[''] after:absolute after:bottom-[10%] after:-left-[2%] after:-right-[2%] after:h-[40%] after:bg-[#2bbbb238] after:-z-10 after:rounded-sm">
                  It's possible.
                </span>
              </h1>
              <p className="text-[#5a6573] max-w-[520px] text-[0.95rem] md:text-base leading-[1.65] font-normal mt-6 mb-10" data-aos="fade-up" data-aos-delay="200">
                Catalysts. Ecosystem enablers. Problem Solvers.<br className="hidden sm:block" />
                At eGov, we're driven by the power of open digital<br className="hidden sm:block" />
                infrastructure and ecosystems to enable governments<br className="hidden sm:block" />
                deliver accessible, inclusive and transparent services to<br className="hidden sm:block" />
                every citizen.
              </p>
              <div className="flex items-center gap-4 flex-wrap" data-aos="fade-up" data-aos-delay="300">
                <a href="#" className="bg-[#2bbbb2] hover:bg-[#24a199] border border-[#2bbbb2] hover:border-[#24a199] text-white font-bold rounded-full px-8 py-3 text-[0.95rem] transition-all duration-300 hover:-translate-y-0.5">
                  Our Approach
                </a>
                <a href="#" className="text-[#002b5e] hover:text-white bg-transparent hover:bg-[#002b5e] border-2 border-[#002b5e] font-bold rounded-full px-8 py-3 text-[0.95rem] transition-all duration-300">
                  Our Impact
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
