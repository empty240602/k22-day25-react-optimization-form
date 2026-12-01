import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/products";
import { useProductStore } from "../store/useProductStore";
import { ProductCard } from "./ProductCard";
import { useMemo, useState } from "react";

export function ProductList() {
  const { isPending, isError, error, data } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const searchText = useProductStore((state) => state.searchText);
  const filter = useProductStore((state) => state.filter);
  const favoriteIds = useProductStore((state) => state.favoriteIds);
  const sort = useProductStore((state) => state.sort);
  const priceFilter = useProductStore((state) => state.priceFilter);
  const categoryFilter = useProductStore((state) => state.category);
  const [count, setCount] = useState(0);

  const filteredProducts = useMemo(() => {
    console.log("Filtering and Arrange Data List...");

    const products = data ?? [];

    let result = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchText.toLowerCase());
      const matchesFavorite =
        filter === "all" || favoriteIds.includes(product.id);
      const matchesPrice =
        priceFilter === "all" ||
        (priceFilter === "under-100" && product.price < 100) ||
        (priceFilter === "over-100" && product.price >= 100);
      const matchesCategory =
        categoryFilter === "all" || categoryFilter === product.category;

      return (
        matchesSearch && matchesFavorite && matchesPrice && matchesCategory
      );
    });

    if (sort === "asc") {
      return result.sort((a, b) => a.price - b.price);
    }

    if (sort === "desc") {
      return result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [
    data,
    searchText,
    filter,
    favoriteIds,
    sort,
    priceFilter,
    categoryFilter,
  ]);

  const resultCount = filteredProducts.length;

  if (isPending) return <p>Loading...</p>;

  if (isError) return <p>{error.message}</p>;

  if (filteredProducts.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center bg-white px-6 py-12 border border-gray-300 border-dashed rounded-xl text-center">
        <p className="mt-6 mb-3 font-medium text-gray-500 text-sm">
          Showing{" "}
          <span className="font-semibold text-gray-900">{resultCount}</span> /{" "}
          {data.length} products
        </p>
        <h3 className="font-semibold text-gray-800 text-lg">
          No Products Found
        </h3>

        <p className="mt-2 text-gray-500 text-sm">
          We couldn't find any products matching your search. Try a different
          keyword or change your filter.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-4 bg-white shadow-sm mb-6 p-4 border border-gray-200 rounded-xl">
        <button
          onClick={() => setCount((prev) => prev + 1)}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-semibold text-white text-sm transition-colors cursor-pointer"
        >
          Tăng Count
        </button>

        <p className="font-medium text-gray-600 text-sm">
          Count:{" "}
          <span className="font-bold tabular-nums text-blue-600 text-lg">
            {count}
          </span>
        </p>
      </div>

      <p className="mt-6 mb-3 font-medium text-gray-500 text-sm">
        Showing{" "}
        <span className="font-semibold text-gray-900">{resultCount}</span> /{" "}
        {data.length} products
      </p>
      <div className="gap-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-6">
        {filteredProducts.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </div>
  );
}
