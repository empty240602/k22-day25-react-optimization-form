import { useQuery } from "@tanstack/react-query";
import { useProductStore } from "../store/useProductStore";
import { fetchCategories } from "../api/products";

export function CategoryFilter() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  const categoryFilter = useProductStore((state) => state.categoryFilter);

  const setCategoryFilter = useProductStore((state) => state.setCategoryFilter);

  if (isPending) {
    return <p className="text-gray-500 text-sm">Loading categories...</p>;
  }

  if (isError) {
    return <p className="text-red-500 text-sm">{error.message}</p>;
  }

  return (
    <select
      value={categoryFilter}
      onChange={(e) => setCategoryFilter(e.target.value)}
      className="bg-white px-4 py-2.5 border border-gray-200 hover:border-gray-400 focus:border-blue-500 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 w-full sm:w-auto min-w-44 font-medium text-gray-700 text-sm transition-colors cursor-pointer"
    >
      <option value="all">All Categories</option>

      {data.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
}
