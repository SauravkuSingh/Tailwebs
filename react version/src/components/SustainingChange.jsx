import React from 'react';

const SustainingChange = () => {
  return (
    <section className="py-20 bg-slate-50 text-center">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl py-12" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-6 leading-tight">
          Driving a stronger, more connected<br className="hidden md:block" />
          <span className="font-bold text-[#002b5e]">sustaining change</span>
        </h2>
        <p className="text-gray-600 mb-12 mx-auto text-base md:text-lg leading-relaxed max-w-[800px]">
          With innovative technologies and citizen-first initiatives, we<br className="hidden md:block" />
          empower individuals, transform communities, and build a<br className="hidden md:block" />
          future-ready digital ecosystem that leaves no one behind.
        </p>
        
        <div className="flex flex-col md:flex-row justify-center gap-6 lg:gap-8 mt-4 mb-8">
          <div className="w-full md:w-1/2 lg:w-[45%]">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden h-full">
              <div className="aspect-video w-full h-full">
                <iframe 
                  src="https://www.youtube.com/embed/qwAd8lfLRcw" 
                  title="YouTube video player" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen 
                  className="w-full h-full border-0"
                ></iframe>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 lg:w-[45%]">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden h-full">
              <div className="aspect-video w-full h-full">
                <iframe 
                  src="https://www.youtube.com/embed/Fn12TK-MU8M" 
                  title="YouTube video player" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen 
                  className="w-full h-full border-0"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainingChange;
