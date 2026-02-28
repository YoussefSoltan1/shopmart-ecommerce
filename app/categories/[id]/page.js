"use client";

import { useEffect, useState, useContext } from "react";
import { useParams } from "next/navigation";
import api from "@/services/api";
import Link from "next/link";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";
import { CartContext } from "@/context/CartContext";

export default function CategoryDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) getCategoryProducts();
  }, [id]);

  const getCategoryProducts = async () => {
    try {
      const catRes = await api.get(`/categories/${id}`);
      setCategory(catRes.data.data);

      const productsRes = await api.get(`/products?category=${id}`);
      setProducts(productsRes.data.data);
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
      <h2 className="text-2xl font-semibold mb-2 text-center">
        {category?.name}
      </h2>

      <p className="text-center text-gray-500 mb-10">
        Products in this category
      </p>

      {products.length === 0 ? (
        <p className="text-center text-gray-500">No products found</p>
      ) : (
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
      )}
    </div>
  );
}