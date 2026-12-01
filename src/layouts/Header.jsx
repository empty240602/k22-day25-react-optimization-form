import { Link } from "react-router";

export function Header() {
  return (
    <header className="top-0 z-50 sticky bg-white/90 backdrop-blur-md border-gray-200 border-b">
      <div className="flex justify-between items-center mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl h-16">
        <div className="flex items-center gap-2">
          <div className="flex justify-center items-center bg-gray-900 rounded-xl w-9 h-9 text-white">
            <span className="font-bold text-lg">MT</span>
          </div>

          <h1 className="font-bold text-gray-900 text-xl tracking-tight">
            Product<span className="text-gray-400">Store</span>
          </h1>
        </div>

        <nav className="flex items-center gap-6">
          <Link
            to="/"
            className="font-medium text-gray-900 hover:text-gray-500 text-sm transition-colors"
          >
            Home
          </Link>

          <Link
            to="/products"
            className="font-medium text-gray-500 hover:text-gray-900 text-sm transition-colors"
          >
            Products
          </Link>

          <Link
            to="/register"
            className="font-medium text-gray-500 hover:text-gray-900 text-sm transition-colors"
          >
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}
