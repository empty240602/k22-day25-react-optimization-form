import { useProductStore } from "../store/useProductStore";

export function PriceFilter() {
  const priceFilter = useProductStore((state) => state.priceFilter);
  const setPriceFilter = useProductStore((state) => state.setPriceFilter);

  return (
    <select
      value={priceFilter}
      onChange={(e) => setPriceFilter(e.target.value)}
      className="bg-white px-4 py-2.5 border border-gray-200 hover:border-gray-400 focus:border-blue-500 rounded-lg outline-none focus:ring-2 focus:ring-blue-500/20 w-full sm:w-auto font-medium text-gray-700 text-sm transition-colors cursor-pointer"
    >
      <option value="all">All Prices</option>
      <option value="under-100">Under $100</option>
      <option value="over-100">$100 and Above</option>
    </select>
  );
}
