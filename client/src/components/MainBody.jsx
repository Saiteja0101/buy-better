import React from "react";

const MainBody = ({ products }) => {
  return (
    <div className="mt-10 max-w-7xl mx-auto px-4 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products && products.length > 0 ? (
        products.map((product, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl p-4 border hover:shadow-xl transition-transform hover:scale-[1.02]"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-48 object-cover rounded-lg mb-3"
            />
            <h3 className="text-gray-800 font-semibold truncate">{product.title}</h3>
            <p className="text-blue-600 font-bold text-lg mt-2">₹{product.price}</p>
            <p className="text-gray-500 text-xs">⭐ {product.rating} | {product.brand}</p>
          </div>
        ))
      ) : (
        <p className="text-gray-500 text-center col-span-full">
          No products to display. Please enter filters and click “Search”.
        </p>
      )}
    </div>
  );
};

export default MainBody;
