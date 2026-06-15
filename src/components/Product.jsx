import React from 'react';

function Product({ id, title, price, rating, image }) {
  return (
    <div className="relative flex flex-col m-5 bg-white z-30 p-10 rounded-md shadow-sm transition-transform hover:scale-105">
      
      <p className="my-3 font-semibold line-clamp-2 h-12">{title}</p>
      
      <p className="mb-2 text-xl font-bold">
        <small>₹</small>
        {price}
      </p>

      <div className="flex text-yellow-500 mb-5">
        {Array(rating).fill().map((_, i) => (
          <span key={i}>⭐</span>
        ))}
      </div>

      <img src={image} alt={title} className="w-full h-48 object-contain mb-5" />

      <button className="mt-auto button bg-yellow-400 hover:bg-yellow-500 text-black py-2 px-4 rounded-md font-semibold border border-yellow-500 active:bg-yellow-600 transition-colors">
        Add to Basket
      </button>
    </div>
  );
}

export default Product;