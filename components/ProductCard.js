"use client";

import { FaStar, FaHeart } from "react-icons/fa";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4">
      
      <img
        src={product.imageCover}
        alt={product.title}
        className="w-full h-64 object-contain mb-4"
      />

      <p className="text-xs text-gray-400 mb-1">
        {product.brand?.name || "DeFacto"}
      </p>

      <h3 className="font-medium text-sm mb-1">
        {product.title}
      </h3>

      <p className="text-xs text-gray-500 mb-2">
        {product.category.name}
      </p>

      <div className="flex items-center gap-1 mb-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar key={i} className="text-yellow-400 text-sm" />
        ))}
        <span className="text-xs text-gray-500 ml-1">
          ({product.ratingsQuantity})
        </span>
      </div>

      <p className="font-semibold mb-3">
        EGP {product.price}.00
      </p>

      <div className="flex items-center gap-2">
        <button className="bg-black text-white flex-1 py-2 rounded-lg text-sm">
          Add To Cart
        </button>

        <FaHeart className="text-gray-400 cursor-pointer" />
      </div>
    </div>
  );
}