import React, { useState } from 'react';
import { IndianRupee, Tag, User, Search, X } from 'lucide-react';

const FilterComponent = ({ onFilterChange }) => {
    const [filters, setFilters] = useState({
        minPrice: '',
        maxPrice: '',
        productName: '',
        gender: '',
        category: ''
    });

    const categories = [
        'Shoes', 'Clothing', 'Electronics', 'Accessories',
        'Home & Garden', 'Beauty', 'Sports', 'Other'
    ];

    // ✅ Add this: handles updates when user types/selects
    const handleInputChange = (field, value) => {
        const newFilters = {
            ...filters,
            [field]: value
        };
        setFilters(newFilters);
        onFilterChange(newFilters); // keep parent in sync
    };

    const clearSingleFilter = (field) => {
        const newFilters = {
            ...filters,
            [field]: ''
        };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleSearch = (e) => {
        e.preventDefault();

        const { productName, minPrice, maxPrice } = filters;

        if (!productName || !minPrice || !maxPrice) {
            alert("Please enter product name, min and max price before searching.");
            return;
        }

        onFilterChange(filters, true);  // true = "user clicked search"
    };

    return (
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-0 -mt-8 relative z-20">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-6">
                <h2 className="text-lg font-semibold text-gray-800 mb-4">
                    Find the Best Products
                </h2>

                <form onSubmit={handleSearch} className="flex flex-wrap gap-4 items-end justify-between">
                    {/* Product Name */}
                    <div className="flex flex-col w-full sm:w-[48%] md:w-[30%] lg:w-[18%]">
                        <label className="block text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">
                            Product Name
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-4 w-4 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={filters.productName}
                                onChange={(e) => handleInputChange('productName', e.target.value)}
                                className="block w-full pl-10 pr-8 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white"
                            />
                            {filters.productName && (
                                <button
                                    type="button"
                                    onClick={() => clearSingleFilter('productName')}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                >
                                    <X className="h-3 w-3 text-gray-400 hover:text-gray-600" />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Min Price */}
                    <div className="flex flex-col w-full sm:w-[48%] md:w-[22%] lg:w-[14%]">
                        <label className="block text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">
                            Min Price
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <IndianRupee className="h-4 w-4 text-gray-400" />
                            </div>
                            <input
                                type="number"
                                placeholder="0"
                                value={filters.minPrice}
                                onChange={(e) => handleInputChange('minPrice', e.target.value)}
                                className="block w-full pl-10 pr-8 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white"
                            />
                        </div>
                    </div>

                    {/* Max Price */}
                    <div className="flex flex-col w-full sm:w-[48%] md:w-[22%] lg:w-[14%]">
                        <label className="block text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">
                            Max Price
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <IndianRupee className="h-4 w-4 text-gray-400" />
                            </div>
                            <input
                                type="number"
                                placeholder="5000"
                                value={filters.maxPrice}
                                onChange={(e) => handleInputChange('maxPrice', e.target.value)}
                                className="block w-full pl-10 pr-8 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white"
                            />
                        </div>
                    </div>

                    {/* Gender */}
                    <div className="flex flex-col w-full sm:w-[48%] md:w-[20%] lg:w-[12%]">
                        <label className="block text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">
                            Gender <span className="text-gray-400 normal-case">(Optional)</span>
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <User className="h-4 w-4 text-gray-400" />
                            </div>
                            <select
                                value={filters.gender}
                                onChange={(e) => handleInputChange('gender', e.target.value)}
                                className="block w-full pl-10 pr-8 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white appearance-none"
                            >
                                <option value="">Any Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="unisex">Unisex</option>
                            </select>
                        </div>
                    </div>

                    {/* Category */}
                    <div className="flex flex-col w-full sm:w-[48%] md:w-[25%] lg:w-[14%]">
                        <label className="block text-xs font-medium text-gray-600 mb-2 uppercase tracking-wide">
                            Category <span className="text-gray-400 normal-case">(Optional)</span>
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Tag className="h-4 w-4 text-gray-400" />
                            </div>
                            <select
                                value={filters.category}
                                onChange={(e) => handleInputChange('category', e.target.value)}
                                className="block w-full pl-10 pr-8 py-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 hover:bg-white appearance-none"
                            >
                                <option value="">All Categories</option>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat.toLowerCase()}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Search Button */}
                    <button
                        type="submit"
                        className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-md transition-all duration-200"
                    >
                        Search
                    </button>
                </form>
            </div>
        </div>
    );
};

export default FilterComponent;
