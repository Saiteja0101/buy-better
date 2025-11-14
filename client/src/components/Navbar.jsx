import React from 'react';
import { Search } from 'lucide-react';

const Navbar = () => {
  return (
    <div className="relative">
      {/* Beautiful Background */}
      <div className="absolute inset-0 bg-linear-to-r from-blue-600 via-purple-600 to-indigo-700">
        <div className="absolute inset-0 bg-black/10"></div>
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-300/10 rounded-full mix-blend-overlay filter blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      {/* Navbar Content */}
      <nav className="relative z-10 py-5 md:py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Content */}
          <div className="text-center">
            {/* Logo Icon */}
            <div className="flex justify-center mb-4">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl shadow-2xl">
                <Search className="h-8 w-8 md:h-12 md:w-12 text-white" />
              </div>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
              BuyBetter
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed font-light">
              Find the perfect products across all e-commerce sites with smart price and category-based recommendations
            </p>

            {/* Decorative Line */}
            <div className="mt-6 flex justify-center">
              <div className="w-24 h-1 bg-white/30 rounded-full"></div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;