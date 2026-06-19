import { ShoppingCart as ShoppingCartIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const Navbar = () => {
  const { cartCount, openCart } = useCart();

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Side - Navigation Links */}
          <div className="flex gap-8">
            <Link
              to="/"
              className="text-gray-700 font-medium text-sm tracking-wide hover:text-gray-900 transition-colors duration-200 uppercase"
            >
              HOME
            </Link>

            <Link
              to="/store"
              className="text-gray-700 font-medium text-sm tracking-wide hover:text-gray-900 transition-colors duration-200 uppercase"
            >
              STORE
            </Link>

            <Link
              to="/about"
              className="text-gray-700 font-medium text-sm tracking-wide hover:text-gray-900 transition-colors duration-200 uppercase"
            >
              ABOUT
            </Link>
          </div>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative p-2 text-gray-700 hover:text-gray-900 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded-lg"
          >
            <ShoppingCartIcon size={24} strokeWidth={1.5} />

            {cartCount > 0 && (
              <span className="absolute top-1 right-1 inline-flex items-center justify-center h-5 w-5 rounded-full bg-red-500 text-white text-xs font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};