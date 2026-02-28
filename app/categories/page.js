"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import Link from "next/link";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories();
  }, []);

  const getCategories = async () => {
    try {
      const { data } = await api.get("/categories");
      setCategories(data.data);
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
        All Categories
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category._id}
            href={`/categories/${category._id}`}
            className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center hover:shadow-md transition"
          >
            <img
              src={category.image}
              alt={category.name}
              className="h-20 object-contain mb-4"
            />

            <p className="text-sm font-medium text-gray-700 text-center">
              {category.name}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}