import React from 'react';

const Stats = () => {
  return (
    <section 
      className="relative h-auto lg:h-[800px] bg-cover bg-center bg-no-repeat py-16 lg:py-0 text-center lg:text-left"
      style={{ backgroundImage: "url('https://egov.org.in/wp-content/themes/egov/assets/images/home-2sec.jpeg')" }}
    >
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-0"></div>
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl relative z-10 h-full flex flex-col justify-between py-12 lg:py-16" data-aos="fade-in" data-aos-duration="1000">
        <div className="flex flex-col lg:flex-row items-start lg:items-center mt-8">
          <div className="w-full lg:w-7/12">
            <h2 className="text-[3rem] lg:text-[4.5rem] font-light text-white tracking-[-2px] mb-4 lg:mb-0">
              1,000,000,068+
            </h2>
          </div>
          <div className="w-full lg:w-5/12 lg:text-right mt-6 lg:mt-0">
            <p className="text-white text-base lg:text-[1.1rem] leading-relaxed font-normal mb-0 lg:text-right text-center">
              Citizens availing public services through<br className="hidden lg:block"/>
              eGov's Digital Public Goods (DPG)
            </p>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-center lg:justify-start gap-8 lg:gap-0 mt-12 lg:mt-0 lg:mb-12">
          <div className="w-full md:w-1/3 lg:w-1/4 mb-8 md:mb-0">
            <h3 className="text-white text-[1.8rem] lg:text-[2.2rem] font-normal mb-1">1.1 Billion+</h3>
            <p className="text-white/75 text-[0.95rem] leading-snug mb-0">Public services delivered</p>
          </div>
          <div className="w-full md:w-5/12 lg:w-1/3">
            <h3 className="text-white text-[1.8rem] lg:text-[2.2rem] font-normal mb-1">50+ partners</h3>
            <p className="text-white/75 text-[0.95rem] leading-snug mb-0">From technology,<br/>governments and NGOs</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
