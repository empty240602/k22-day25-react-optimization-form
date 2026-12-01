import { useProductStore } from "../store/useProductStore";

export function SortFilter() {
  const sort = useProductStore((state) => state.sort);
  const setSort = useProductStore((state) => state.setSort);

  return (
    <select
      value={sort}
      onChange={(e) => setSort(e.target.value)}
      className="bg-white px-4 py-2.5 border border-gray-200 hover:border-gray-400 focus:border-blue-500 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 w-full sm:w-auto font-medium text-gray-700 text-sm transition-colors cursor-pointer"
    >
      <option value="default">Default</option>
      <option value="asc">Price: Low to High</option>
      <option value="desc">Price: High to Low</option>
    </select>
  );
}
