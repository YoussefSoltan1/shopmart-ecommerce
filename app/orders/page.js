"use client";

import { useEffect, useState, useContext } from "react";
import api from "@/services/api";
import { AuthContext } from "@/context/AuthContext";

export default function OrdersPage() {
  const { user } = useContext(AuthContext);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = user?.id || user?._id;

  useEffect(() => {
    if (userId) {
      getOrders();
    } else {
      setLoading(false);
    }
  }, [userId]);

  const getOrders = async () => {
    try {
      const { data } = await api.get(`/orders/user/${userId}`);
      setOrders(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return <p className="text-center py-20 text-gray-500">Loading...</p>;

  if (!userId)
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-semibold mb-4">All Orders</h2>
        <p className="text-gray-500">You need to login first</p>
      </div>
    );

  if (orders.length === 0)
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-semibold mb-4">All Orders</h2>
        <p className="text-gray-500">You have no orders yet</p>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-6 py-14">
      <h2 className="text-3xl font-semibold mb-10">
        All Orders
      </h2>

      <div className="space-y-8">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm"
          >
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-lg font-semibold">
                  Order #{order.id}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Order Date:{" "}
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="text-right text-sm">
                <p>
                  Payment:{" "}
                  <span
                    className={`font-medium ${
                      order.isPaid
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {order.isPaid ? "Paid" : "Not Paid"}
                  </span>
                </p>

                <p className="mt-1">
                  Delivered:{" "}
                  <span
                    className={`font-medium ${
                      order.isDelivered
                        ? "text-green-600"
                        : "text-yellow-500"
                    }`}
                  >
                    {order.isDelivered ? "Yes" : "No"}
                  </span>
                </p>
              </div>
            </div>

            {/* Items */}
            <div className="space-y-2 mb-6">
              {order.cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex justify-between text-sm"
                >
                  <span className="text-gray-700">
                    {item.product.title}
                  </span>
                  <span className="font-medium">
                    EGP {item.price}
                  </span>
                </div>
              ))}
            </div>

            <hr className="my-6" />

            {/* Total */}
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>{order.totalOrderPrice} EGP</span>
            </div>

            {/* Shipping */}
            <div className="mt-6 bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm">
              <p className="font-semibold mb-2">
                Shipping Address
              </p>
              <p className="text-gray-600">
                {order.shippingAddress?.details},{" "}
                {order.shippingAddress?.city}
              </p>
              <p className="text-gray-600 mt-1">
                Phone: {order.shippingAddress?.phone}
              </p>
            </div>

            <p className="text-xs text-gray-400 text-right mt-6">
              Last updated:{" "}
              {new Date(order.updatedAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}