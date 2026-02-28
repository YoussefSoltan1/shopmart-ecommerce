"use client";

import { useEffect, useState, useContext } from "react";
import { useParams } from "next/navigation";
import api from "@/services/api";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";
import { CartContext } from "@/context/CartContext";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) getProduct();
  }, [id]);

  const getProduct = async () => {
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return <p className="text-center py-20 text-gray-500">Loading...</p>;

  if (!product)
    return <p className="text-center py-20 text-red-500">Product not found</p>;

  const images = [product.imageCover, ...(product.images || [])];

  return (
    <div className="max-w-5xl mx-auto px-6 py-14">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 grid md:grid-cols-2 gap-12 items-center">

        {/* Clean Slider (drag only) */}
        <div>
          <Swiper
            grabCursor={true}
            slidesPerView={1}
            spaceBetween={20}
            className="w-full"
          >
            {images.map((img, index) => (
              <SwiperSlide key={index}>
                <img
                  src={img}
                  alt={product.title}
                  className="w-full object-contain select-none"
                  draggable={false}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Details Section */}
        <div>
          <p className="text-sm text-gray-400 mb-1">
            {product.brand?.name}
          </p>

          <h2 className="text-xl font-semibold mb-3">
            {product.title}
          </h2>

          <p className="text-gray-600 mb-3">
            {product.description}
          </p>

          <p className="text-sm text-gray-400 mb-2">
            {product.category?.name}
          </p>

          <div className="flex items-center gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar
                key={i}
                className={`text-sm ${
                  i < Math.round(product.ratingsAverage)
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
            <span className="text-sm text-gray-500 ml-2">
              ({product.ratingsQuantity})
            </span>
          </div>

          <p className="text-lg font-bold mb-6">
            EGP {product.price}.00
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={() => addToCart(product._id)}
              className="flex-1 bg-black text-white py-3 rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition"
            >
              <FaShoppingCart className="text-sm" />
              Add To Cart
            </button>

            <button className="text-xl text-gray-500 hover:text-black transition">
              <FiHeart />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}