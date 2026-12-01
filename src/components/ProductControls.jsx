import { CategoryFilter } from "./CategoryFilter";
import { PriceFilter } from "./PriceFilter";
import { ProductFilter } from "./ProductFilter";
import { SearchInput } from "./SearchInput";
import { SortFilter } from "./SortFilter";

export function ProductControls() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-3">
        <SearchInput />
        <ProductFilter />
      </div>

      <div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-3">
        <PriceFilter />
        <SortFilter />
      </div>

      <CategoryFilter />
    </div>
  );
}
