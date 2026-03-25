
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800 text-white">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <div className="text-xl font-bold text-blue-500">
          MyApp 🚀
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-blue-400 transition">
            Home
          </Link>
          <Link to="/" className="hover:text-blue-400 transition">
            Features
          </Link>
          <Link to="/" className="hover:text-blue-400 transition">
            Products
          </Link>
          <Link to="/" className="hover:text-blue-400 transition">
            About
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login"
            className="px-4 py-1.5 text-sm border border-gray-600 rounded-lg hover:bg-gray-800 transition">
            Login
          </Link>
          <Link to="/signup"
            className="px-4 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition">
            Sign Up
          </Link>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;