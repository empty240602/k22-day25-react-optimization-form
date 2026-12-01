import { Heart, Star } from "lucide-react";
import { useProductStore } from "../store/useProductStore";

export function ProductCard({ product }) {
  const favoriteIds = useProductStore((state) => state.favoriteIds);
  const toggleFavorite = useProductStore((state) => state.toggleFavorite);

  const isFavorite = favoriteIds.includes(product.id);

  return (
    <div className="group bg-white shadow-sm hover:shadow-lg border border-gray-200 rounded-xl overflow-hidden transition-all hover:-translate-y-1 duration-300">
      <div className="relative bg-gray-50 aspect-square overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="p-4 w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
        />

        <button
          onClick={() => toggleFavorite(product.id)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          className={`top-3 cursor-pointer right-3 absolute flex justify-center items-center ${
            isFavorite ? "bg-red-50" : "bg-white hover:bg-red-50"
          } shadow-sm rounded-full w-9 h-9 transition-colors`}
        >
          <Heart
            size={20}
            className={`transition-colors ${
              isFavorite
                ? "fill-red-500 text-red-500"
                : "text-gray-500 hover:text-red-500"
            }`}
          />
        </button>
      </div>

      <div className="p-4">
        <h3 className="min-h-12 font-semibold text-gray-800 text-sm line-clamp-2">
          {product.title}
        </h3>

        <p className="mt-2 text-gray-500 text-xs capitalize">
          {product.category.replaceAll("-", " ")}
        </p>

        <div className="flex items-center gap-1 mt-3">
          <Star size={16} className="fill-yellow-400 text-yellow-400" />
          <span className="font-medium text-gray-600 text-sm">
            {product.rating}
          </span>
        </div>

        <div className="flex justify-between items-center mt-3">
          <p className="font-bold text-gray-900 text-lg">
            ${product.price.toFixed(2)}
          </p>

          <span className="text-gray-400 text-xs">Product #{product.id}</span>
        </div>
      </div>
    </div>
  );
}
