import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CartProvider from "../context/CartContext";
import AuthProvider from "../context/AuthContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 flex flex-col min-h-screen">
        <AuthProvider>
          <CartProvider>
            <Navbar />

            <main className="flex-1">
              {children}
            </main>

            <Footer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}