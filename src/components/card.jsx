// src/components/ProductCard.jsx
import React from "react";

const Card = ({ title, price, img, onAdd }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 w-64 hover:scale-105 transition">
      <img
        src={img}
        alt={title}
        className="w-full h-40 object-cover rounded-xl"
      />

      <h3 className="text-lg font-semibold mt-3">{title}</h3>
      <p className="text-gray-600">${price}</p>

      <button
        onClick={onAdd}
        className="mt-4 w-full bg-blue-500 text-white py-2 rounded-xl hover:bg-blue-600 transition"
      >
        Add to Cart 🛒
      </button>
    </div>
  );
};

export default Card;