"use client";

import Link from "next/link";
import { useContext, useState, useRef, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import { FaUser, FaShoppingCart } from "react-icons/fa";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between shadow-sm">

      {/* Logo */}
      <Link href="/" className="flex items-center gap-3">
        <div className="bg-black text-white w-9 h-9 flex items-center justify-center rounded-md text-sm font-semibold">
          S
        </div>
        <span className="text-lg font-semibold tracking-tight">
          ShopMart
        </span>
      </Link>

      {/* Center Links */}
      {user && (
        <div className="hidden md:flex gap-10 text-sm font-medium text-gray-700">
          <Link href="/products" className="hover:text-black transition-colors duration-200">
            Products
          </Link>
          <Link href="/brands" className="hover:text-black transition-colors duration-200">
            Brands
          </Link>
          <Link href="/categories" className="hover:text-black transition-colors duration-200">
            Categories
          </Link>
        </div>
      )}

      {/* Right Section */}
      <div className="flex items-center gap-6 relative text-gray-700">

        {user ? (
          <>
            {/* User Icon */}
            <div className="relative" ref={dropdownRef}>
              <FaUser
                className="cursor-pointer hover:text-black transition-colors duration-200 text-base"
                onClick={() => setOpen(!open)}
              />

              {open && (
                <div className="absolute right-0 mt-4 w-44 bg-white border border-gray-200 rounded-lg shadow-lg py-2 text-sm">
                  <div className="px-4 py-2 text-gray-500 cursor-default">
  My Account
</div>

<hr className="my-1 border-gray-200" />

                  <Link
                    href="/orders"
                    className="block px-4 py-2 hover:bg-gray-100 transition"
                  >
                    Your Orders
                  </Link>

                  <button
                    onClick={logout}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 transition"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Cart */}
            <Link href="/cart" className="relative">
              <FaShoppingCart className="text-base hover:text-black transition-colors duration-200" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-medium">
                  {cartCount}
                </span>
              )}
            </Link>
          </>
        ) : (
          <div className="flex gap-6 text-sm font-medium">
            <Link href="/login" className="hover:text-black transition-colors duration-200">
              Login
            </Link>
            <Link href="/register" className="hover:text-black transition-colors duration-200">
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}