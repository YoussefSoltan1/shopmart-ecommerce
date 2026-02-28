"use client";

import { useContext, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuthContext } from "../../context/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      await login(formData.email, formData.password);
      router.push("/");
    } catch (error) {
      const message =
        error.response?.data?.errors?.[0]?.msg ||
        error.response?.data?.message ||
        "Invalid email or password";

      setErrorMessage(message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">

      {/* Title outside card */}
      <h1 className="text-3xl font-bold mb-8">
        Welcome Back !
      </h1>

      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-md">
        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block text-sm mb-2">Email</label>
            <input
              type="email"
              placeholder="ahmed@gmail.com"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Password</label>
            <input
              type="password"
              placeholder="Ahmed@123"
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
            />
          </div>

          {errorMessage && (
            <p className="text-red-500 text-sm text-center">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-md hover:opacity-90 transition"
          >
            Submit
          </button>

        </form>
      </div>

      <p className="mt-6 text-sm">
        If you don't have account, please{" "}
        <Link href="/register" className="text-blue-600 hover:underline">
          SignUp
        </Link>{" "}
        Now
      </p>

    </div>
  );
}