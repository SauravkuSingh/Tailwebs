import React, { useState } from 'react';
import { CalendarDays, Shuffle, Building2, Heart, ArrowRight } from 'lucide-react';

const Approaches = () => {
  const [activeTab, setActiveTab] = useState('past');

  return (
    <section className="relative z-20">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl relative -mt-[70px]" data-aos="fade-up">
        <div className="bg-white rounded-[2rem] shadow-xl p-6 md:p-12">
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="w-full lg:w-5/12 flex flex-col lg:pr-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#002b5e] leading-tight">
                Our commitment and<br/>bold approaches
              </h2>
              
              <div className="flex flex-col space-y-4 mt-4">
                <button 
                  onClick={() => setActiveTab('past')}
                  className={`text-left rounded-full py-4 px-6 font-bold flex items-center gap-4 transition-all duration-300 ${
                    activeTab === 'past' 
                      ? 'bg-[#0d82fa] text-white shadow-md border-transparent' 
                      : 'bg-transparent text-gray-800 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <CalendarDays className={`w-5 h-5 ${activeTab === 'past' ? 'text-white' : 'text-gray-500'}`} /> 
                  For the last 20 years
                </button>
                <button 
                  onClick={() => setActiveTab('future')}
                  className={`text-left rounded-full py-4 px-6 font-bold flex items-center gap-4 transition-all duration-300 ${
                    activeTab === 'future' 
                      ? 'bg-[#0d82fa] text-white shadow-md border-transparent' 
                      : 'bg-transparent text-gray-800 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <Shuffle className={`w-5 h-5 ${activeTab === 'future' ? 'text-white' : 'text-gray-500'}`} /> 
                  For the future
                </button>
                <button 
                  onClick={() => setActiveTab('nation')}
                  className={`text-left rounded-full py-4 px-6 font-bold flex items-center gap-4 transition-all duration-300 ${
                    activeTab === 'nation' 
                      ? 'bg-[#0d82fa] text-white shadow-md border-transparent' 
                      : 'bg-transparent text-gray-800 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <Building2 className={`w-5 h-5 ${activeTab === 'nation' ? 'text-white' : 'text-gray-500'}`} /> 
                  For the nation
                </button>
                <button 
                  onClick={() => setActiveTab('life')}
                  className={`text-left rounded-full py-4 px-6 font-bold flex items-center gap-4 transition-all duration-300 ${
                    activeTab === 'life' 
                      ? 'bg-[#0d82fa] text-white shadow-md border-transparent' 
                      : 'bg-transparent text-gray-800 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${activeTab === 'life' ? 'text-white' : 'text-gray-500'}`} /> 
                  For a better life
                </button>
              </div>
            </div>
            
            <div className="w-full lg:w-7/12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                {/* Card 1 */}
                <div className="bg-[#2bbbb2] rounded-[1.5rem] text-white overflow-hidden flex flex-col h-full min-h-[350px]">
                  <div className="p-8 flex flex-col flex-1 relative z-10">
                    <h3 className="text-4xl md:text-5xl font-bold mb-2">210+</h3>
                    <p className="text-lg leading-tight mb-6">Mission Mode<br/>Projects</p>
                    <a href="#" className="bg-white/90 hover:bg-white text-gray-900 rounded-full px-5 py-2 font-bold w-fit text-sm flex items-center gap-2 transition-colors">
                      View All <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                  <div className="relative mt-auto min-h-[180px]">
                    <img 
                      src="https://egov-website-content.s3.ap-south-1.amazonaws.com/wp-content/uploads/2024/08/ICU-Equipment.G16.2k-1-3.png" 
                      alt="Hospital Bed" 
                      className="absolute bottom-0 right-0 max-h-[200px] object-contain scale-[1.2] translate-x-[10%] translate-y-[10%]"
                    />
                  </div>
                </div>
                
                {/* Card 2 */}
                <div className="bg-[#0d82fa] rounded-[1.5rem] text-white overflow-hidden flex flex-col h-full min-h-[350px]">
                  <div className="p-8 flex flex-col flex-1 relative z-10">
                    <h3 className="text-4xl md:text-5xl font-bold mb-2">2 Bn</h3>
                    <p className="text-lg leading-tight mb-6">Digital<br/>Transactions</p>
                    <a href="#" className="bg-white/90 hover:bg-white text-gray-900 rounded-full px-5 py-2 font-bold w-fit text-sm flex items-center gap-2 transition-colors">
                      View All <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                  <div className="relative mt-auto min-h-[180px]">
                    <img 
                      src="https://egov-website-content.s3.ap-south-1.amazonaws.com/wp-content/uploads/2025/10/covid-vaccine-1.png" 
                      alt="Vaccine" 
                      className="absolute bottom-0 right-0 max-h-[200px] object-contain scale-[1.1] translate-x-[5%] translate-y-[10%]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Approaches;
