"use client";

import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Link from "next/link";

export default function Home() {
  const { user } = useContext(AuthContext);

  return (
    <div className="text-center py-24 px-6">
      {user && (
        <p className="text-gray-500 mb-2">
          Hi {user.name}
        </p>
      )}

      <h1 className="text-5xl font-bold mb-6">
        Welcome to ShopMart
      </h1>

      <p className="text-gray-600 max-w-2xl mx-auto mb-8">
        Discover the latest technology, fashion, and lifestyle products.
        Quality guaranteed with fast shipping and excellent customer service.
      </p>

      <div className="flex justify-center gap-4">
        <Link
          href="/products"
          className="bg-black text-white px-6 py-3 rounded-lg"
        >
          Shop Now
        </Link>

        <Link
          href="/categories"
          className="border border-black px-6 py-3 rounded-lg"
        >
          Browse Categories
        </Link>
      </div>
    </div>
  );
}