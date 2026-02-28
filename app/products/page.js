"use client";

import { useEffect, useState, useContext } from "react";
import { useSearchParams } from "next/navigation";
import api from "@/services/api";
import Link from "next/link";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";
import { CartContext } from "@/context/CartContext";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const brand = searchParams.get("brand");
  const category = searchParams.get("category");

  const { addToCart } = useContext(CartContext);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts();
  }, [brand, category]);

  const getProducts = async () => {
    try {
      let url = "/products";

      if (brand) {
        url += `?brand=${brand}`;
      }

      if (category) {
        url += brand
          ? `&category=${category}`
          : `?category=${category}`;
      }

      const { data } = await api.get(url);
      setProducts(data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return <p className="text-center py-20 text-gray-500">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-semibold mb-10 text-center">
        Products
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition"
          >
            <Link href={`/products/${product._id}`}>
              <img
                src={product.imageCover}
                alt={product.title}
                className="w-full h-52 object-contain mb-4"
              />

              <p className="text-xs text-gray-400">
                {product.brand?.name}
              </p>

              <p className="text-sm font-semibold mt-1 line-clamp-1">
                {product.title}
              </p>

              <p className="text-xs text-gray-400 mt-1">
                {product.category?.name}
              </p>

              <div className="flex items-center gap-1 mt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar
                    key={i}
                    className={`text-xs ${
                      i < Math.round(product.ratingsAverage)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="text-xs text-gray-500 ml-1">
                  ({product.ratingsQuantity})
                </span>
              </div>

              <p className="text-sm font-bold mt-2">
                EGP {product.price}.00
              </p>
            </Link>

            <div className="flex items-center gap-3 mt-4">
              <button
                onClick={() => addToCart(product._id)}
                className="flex-1 bg-black text-white py-2 rounded-full text-sm flex items-center justify-center gap-2 hover:opacity-90 transition"
              >
                <FaShoppingCart className="text-xs" />
                Add To Cart
              </button>

              <button className="text-xl text-gray-500 hover:text-black transition">
                <FiHeart />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}