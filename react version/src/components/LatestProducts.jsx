import React, { useState, useEffect } from 'react';
import { ArrowRight, Search, Loader2 } from 'lucide-react';

// Mock Data based on eGov Foundation's domains
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "DIGIT Property Tax System",
    category: "Revenue Mobilisation",
    price: "$5,000/yr",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=250&fit=crop",
    desc: "Streamlined property tax collection and assessment system for urban local bodies."
  },
  {
    id: 2,
    name: "Citizen Grievance Redressal",
    category: "Citizen Services",
    price: "$2,500/yr",
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=400&h=250&fit=crop",
    desc: "A unified platform for citizens to register and track complaints seamlessly."
  },
  {
    id: 3,
    name: "10 Bed ICU Setup",
    category: "Public Health",
    price: "$50,000",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=250&fit=crop",
    desc: "Comprehensive software and hardware integration for rural healthcare facilities."
  },
  {
    id: 4,
    name: "Water & Sewerage Billing",
    category: "Water & Sanitation",
    price: "$3,000/yr",
    image: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=400&h=250&fit=crop",
    desc: "Automated billing and connection management for local water authorities."
  },
  {
    id: 5,
    name: "DRISTI Online Dispute Resolution",
    category: "Justice Delivery",
    price: "$10,000/yr",
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=250&fit=crop",
    desc: "Digital platform for alternative dispute resolution and legal proceedings."
  },
  {
    id: 6,
    name: "mCollect Revenue System",
    category: "Revenue Mobilisation",
    price: "$1,500/yr",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop",
    desc: "Demand-based revenue collection system for miscellaneous municipal charges."
  }
];

const CATEGORIES = ["All", "Revenue Mobilisation", "Citizen Services", "Public Health", "Water & Sanitation", "Justice Delivery"];

const LatestProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Simulate API fetch
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setProducts(MOCK_PRODUCTS);
      setLoading(false);
    }, 1500); // 1.5s simulated loading time
    
    return () => clearTimeout(timer);
  }, []);

  // Filter products based on search and category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <h2 className="text-3xl md:text-4xl lg:text-5xl text-center md:text-left mb-12 text-gray-900" data-aos="fade-up">
          Latest at <span className="font-bold text-[#002b5e]">eGov</span>
        </h2>
        
        {/* Search and Filter Controls */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12 justify-between items-start lg:items-center" data-aos="fade-up" data-aos-delay="100">
          
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 w-full lg:w-auto">
            {CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2 font-bold transition-all duration-300 text-sm md:text-base ${
                  activeCategory === category 
                    ? 'bg-[#2bbbb2] text-white border-transparent' 
                    : 'bg-transparent text-[#002b5e] border-2 border-[#002b5e] hover:bg-[#002b5e] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full lg:w-72 shrink-0">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-full leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-[#2bbbb2] focus:border-[#2bbbb2] sm:text-sm transition-all"
            />
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-[#2bbbb2] animate-spin mb-4" />
            <p className="text-gray-500 font-medium">Fetching latest products...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {filteredProducts.map((product, index) => (
              <div key={product.id} className="bg-gray-50 h-full border-0 rounded-[1.5rem] shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col group" data-aos="fade-up" data-aos-delay={200 + index * 100}>
                <div className="overflow-hidden h-[200px]">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 bg-white rounded-b-[1.5rem] border border-t-0 border-gray-100 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-[#2bbbb2] uppercase tracking-wider">{product.category}</span>
                    <span className="text-sm font-bold text-gray-900 bg-gray-100 px-2 py-1 rounded-md">{product.price}</span>
                  </div>
                  <h5 className="font-bold text-lg text-gray-900 mb-2">{product.name}</h5>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed flex-1">{product.desc}</p>
                  <a href="#" className="text-[#2bbbb2] hover:text-[#24a199] text-decoration-none font-bold text-sm flex items-center gap-2 mt-auto group-hover:translate-x-1 transition-transform w-fit">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-gray-50 rounded-3xl border border-gray-100 border-dashed">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 text-center max-w-md">
              We couldn't find any products matching "{searchQuery}" in the {activeCategory} category. 
              Try adjusting your filters.
            </p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="mt-6 text-[#2bbbb2] font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
        
        {!loading && filteredProducts.length > 0 && (
          <div>
            <a href="#" className="bg-[#2bbbb2] hover:bg-[#24a199] text-white font-bold rounded-full px-8 py-3 inline-block transition-colors">
              View All Products
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default LatestProducts;
