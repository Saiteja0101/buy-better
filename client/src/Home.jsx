import React, { useState } from 'react';
import Navbar from './components/Navbar';
import MainBody from './components/MainBody';
import FilterComponent from './components/Filter';

const Home = () => {
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    productName: '',
    gender: '',
    category: ''
  });

  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ This runs when user changes filters or clicks "Search"
  const handleFilterChange = async (newFilters, searchTriggered = false) => {
    setFilters(newFilters);

    // Only search when button is clicked
    if (searchTriggered) {
      setLoading(true);

      try {
        const response = await fetch("http://127.0.0.1:8000/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            product_name: newFilters.productName,
            min_price: parseFloat(newFilters.minPrice),
            max_price: parseFloat(newFilters.maxPrice),
            gender: newFilters.gender,
            category: newFilters.category,
          }),
        });

        if (!response.ok) {
          throw new Error("Failed to fetch recommendations");
        }

        const data = await response.json();
        setSearchResults(data.recommendations || []);
      } catch (error) {
        console.error(error);
        alert("Something went wrong while fetching products");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      <Navbar />
      <div className="my-8">
        <FilterComponent onFilterChange={handleFilterChange} />
        
        {loading ? (
          <div className="text-center text-gray-600 mt-10">Loading products...</div>
        ) : (
          <MainBody filters={filters} products={searchResults} />
        )}
      </div>
    </div>
  );
};

export default Home;
