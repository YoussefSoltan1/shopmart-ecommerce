"use client";

import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import Link from "next/link";
import { FaTrash } from "react-icons/fa";

export default function CartPage() {
  const { cart, removeItem, updateQuantity, clearCart } =
    useContext(CartContext);

  if (!cart) return null;

  
  if (cart.products.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold mb-6">
          Shopping Cart
        </h2>

        <div className="mt-20">
          <h3 className="text-xl font-medium mb-6">
            Your Cart Is Empty
          </h3>

          <Link
            href="/products"
            className="bg-black text-white px-6 py-3 rounded-lg"
          >
            Add ones
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-semibold mb-2">
        Shopping Cart
      </h2>

      <p className="text-gray-500 mb-8">
        {cart.products.length} items in your cart
      </p>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Side */}
        <div className="lg:col-span-2 space-y-6">
          {cart.products.map((item) => (
            <div
              key={item.product._id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex justify-between items-center"
            >
              <div className="flex items-center gap-6">
                <img
                  src={item.product.imageCover}
                  alt={item.product.title}
                  className="w-24"
                />

                <div>
                  <h3 className="font-semibold">
                    {item.product.title}
                  </h3>

                  <p className="text-gray-400 text-sm">
                    {item.product.brand?.name} ·{" "}
                    {item.product.category?.name}
                  </p>

                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product._id,
                          item.count - 1
                        )
                      }
                      className="w-8 h-8 border rounded-md"
                    >
                      -
                    </button>

                    <span>{item.count}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product._id,
                          item.count + 1
                        )
                      }
                      className="w-8 h-8 border rounded-md"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <p className="font-semibold">
                  EGP {item.price}
                </p>

                <button
                  onClick={() =>
                    removeItem(item.product._id)
                  }
                  className="text-red-500 text-sm mt-3"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-fit">
          <h3 className="text-lg font-semibold mb-6">
            Order Summary
          </h3>

          <div className="flex justify-between mb-4">
            <span className="text-gray-500">
              Subtotal ({cart.products.length} items)
            </span>
            <span>EGP {cart.totalCartPrice}</span>
          </div>

          <div className="flex justify-between mb-4">
            <span className="text-gray-500">
              Shipping
            </span>
            <span className="text-green-600">
              Free
            </span>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between font-semibold text-lg mb-6">
            <span>Total</span>
            <span>EGP {cart.totalCartPrice}</span>
          </div>

          <Link
            href="/products"
            className="block text-center border border-gray-300 rounded-lg py-3 mb-4"
          >
            Continue Shopping
          </Link>

          <Link
  href="/checkout"
  className="block w-full text-center bg-black text-white py-3 rounded-lg hover:opacity-90 transition"
>
  Proceed to Checkout
</Link>
        </div>
      </div>

      {/* Clear Cart */}
      <div className="flex justify-end mt-10">
        <button
          onClick={clearCart}
          className="flex items-center gap-2 border border-gray-300 rounded-full px-5 py-2 text-red-500 hover:bg-gray-50 transition"
        >
          <FaTrash />
          clear cart
        </button>
      </div>
    </div>
  );
}