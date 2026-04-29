import React from 'react';

const Supporters = () => {
  return (
    <section className="py-8 bg-white mb-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl py-6">
        <h3 className="text-2xl text-gray-900 mb-8" data-aos="fade-up">
          Our <span className="font-bold text-[#002b5e]">Supporters</span>
        </h3>
        <div className="flex flex-wrap justify-between items-center gap-8 md:gap-4 opacity-75" data-aos="zoom-in" data-aos-delay="100">
          <img src="https://via.placeholder.com/140x50/ffffff/666666?text=CO+DEVELOP" alt="Co Develop" className="h-[40px] md:h-[50px] w-auto grayscale-hover" />
          <img src="https://via.placeholder.com/160x50/ffffff/666666?text=Hewlett+Packard" alt="Hewlett Packard" className="h-[40px] md:h-[50px] w-auto grayscale-hover" />
          <img src="https://via.placeholder.com/140x50/ffffff/666666?text=TATA+TRUSTS" alt="Tata Trusts" className="h-[40px] md:h-[50px] w-auto grayscale-hover" />
          <img src="https://via.placeholder.com/180x50/ffffff/666666?text=BILL+%26+MELINDA" alt="Gates Foundation" className="h-[40px] md:h-[50px] w-auto grayscale-hover" />
          <img src="https://via.placeholder.com/140x50/ffffff/666666?text=NASSCOM" alt="Nasscom" className="h-[40px] md:h-[50px] w-auto grayscale-hover" />
        </div>
      </div>
    </section>
  );
};

export default Supporters;
