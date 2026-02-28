"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import Link from "next/link";

export default function BrandsPage() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBrands();
  }, []);

  const getBrands = async () => {
    try {
      const { data } = await api.get("/brands");
      setBrands(data.data);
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
        All Brands
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {brands.map((brand) => (
          <Link
            key={brand._id}
            href={`/brands/${brand._id}`}
            className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center hover:shadow-md transition"
          >
            <img
              src={brand.image}
              alt={brand.name}
              className="h-16 object-contain mb-4"
            />

            <p className="text-sm font-medium text-gray-700 text-center">
              {brand.name}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}