import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  FaShoppingCart,
  FaUser,
  FaBars,
  FaTimes,
  FaSearch,
} from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartItems } = useCart();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-600"
        >
          E-commerce
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">

          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>

          <Link to="/products" className="hover:text-blue-600">
            Products
          </Link>

          <Link to="/categories" className="hover:text-blue-600">
            Categories
          </Link>

        </div>

        {/* Search Bar */}
        <div className="hidden lg:flex items-center bg-gray-100 rounded-lg px-3 py-2 w-80">

          <FaSearch className="text-gray-500" />

          <input
            type="text"
            placeholder="Search products..."
            className="bg-transparent outline-none ml-2 w-full"
          />

        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-5">

          <Link to="/login">
            <FaUser className="text-2xl hover:text-blue-600" />
          </Link>

          <Link to="/cart" className="relative">

            <FaShoppingCart className="text-2xl hover:text-blue-600" />

            <span
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex justify-center items-center"
            >
              0
            </span>

          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (

        <div className="md:hidden bg-white border-t">

          <Link
            to="/"
            className="block px-5 py-3 hover:bg-gray-100"
          >
            Home
          </Link>

          <Link
            to="/products"
            className="block px-5 py-3 hover:bg-gray-100"
          >
            Products
          </Link>

          <Link
            to="/categories"
            className="block px-5 py-3 hover:bg-gray-100"
          >
            Categories
          </Link>

          <Link
            to="/login"
            className="block px-5 py-3 hover:bg-gray-100"
          >
            Login
          </Link>

          <Link
              to="/cart"
              className="relative"
          >
              🛒 Cart

            {cartItems.length > 0 && (
            <span className="ml-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs">
            {cartItems.length}
        </span>
          )}
      </Link>

        </div>

      )}
    </nav>
  );
}

export default Navbar;