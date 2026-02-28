"use client";

import { useEffect, useState, useContext } from "react";
import api from "../services/api";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";
import Link from "next/link";
import { CartContext } from "../context/CartContext";

export default function ProductsSection() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const { data } = await api.get("/products");
      setProducts(data.data.slice(0, 8));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-4"
          >
            <Link href={`/products/${product._id}`}>
              <div className="cursor-pointer">
                <img
                  src={product.imageCover}
                  alt={product.title}
                  className="w-full h-64 object-contain mb-4"
                />

                <p className="text-xs text-gray-400 mb-1">
                  {product.brand?.name || "DeFacto"}
                </p>

                <h3 className="text-sm font-medium mb-1">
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
              </div>
            </Link>

            <div className="flex items-center">
              <button
                onClick={() => addToCart(product._id)}
                className="bg-black text-white flex-1 py-2 rounded-lg text-sm flex items-center justify-center gap-2"
              >
                <FaShoppingCart className="text-xs" />
                Add To Cart
              </button>

              <FiHeart className="ml-3 text-gray-500 text-xl cursor-pointer hover:text-black transition" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}