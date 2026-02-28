"use client";

import { useState, useContext } from "react";
import { useRouter } from "next/navigation";
import api from "@/services/api";
import { CartContext } from "@/context/CartContext";

export default function CheckoutPage() {
  const { cart } = useContext(CartContext);
  const router = useRouter();

  const [formData, setFormData] = useState({
    details: "",
    phone: "",
    city: "",
  });

  const [loading, setLoading] = useState(false);

  const handlePayment = async (e) => {
    e.preventDefault();

    if (!cart?._id) {
      alert("Cart is empty");
      return;
    }

    try {
      setLoading(true);

      const { data } = await api.post(
  `/orders/checkout-session/${cart._id}`,
  {
    shippingAddress: formData,
  },
  {
    params: {
      url: `${window.location.origin}/orders`,
    },
  }
);

      window.location.href = data.session.url;

    } catch (error) {
      console.log(error);
      alert("Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-14">
      <h2 className="text-2xl font-semibold mb-8 text-center">
        Shipping Address
      </h2>

      <form
        onSubmit={handlePayment}
        className="bg-white border border-gray-200 rounded-xl p-6 space-y-4"
      >
        <input
          type="text"
          placeholder="Details"
          className="w-full border border-gray-300 rounded px-3 py-2"
          value={formData.details}
          onChange={(e) =>
            setFormData({ ...formData, details: e.target.value })
          }
          required
        />

        <input
          type="tel"
          placeholder="Phone"
          className="w-full border border-gray-300 rounded px-3 py-2"
          value={formData.phone}
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
          required
        />

        <input
          type="text"
          placeholder="City"
          className="w-full border border-gray-300 rounded px-3 py-2"
          value={formData.city}
          onChange={(e) =>
            setFormData({ ...formData, city: e.target.value })
          }
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white py-3 rounded-full hover:opacity-90 transition"
        >
          {loading ? "Processing..." : "Pay Now"}
        </button>
      </form>
    </div>
  );
}