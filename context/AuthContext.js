"use client";

import { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import api from "../services/api";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("userToken");

    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);
      } catch {
        localStorage.removeItem("userToken");
        setUser(null);
      }
    }
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/signin", {
      email,
      password,
    });

    localStorage.setItem("userToken", data.token);

    const decoded = jwtDecode(data.token);
    setUser(decoded);
  };

  const register = async (formData) => {
    await api.post("/auth/signup", formData);
  };

  const logout = () => {
    localStorage.removeItem("userToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}