import { FavoriteCount } from "../components/FavoriteCount";
import { ProductControls } from "../components/ProductControls";
import { ProductList } from "../components/ProductList";
import { ProductSummary } from "../components/ProductSummary";

export function Products() {
  return (
    <div className="space-y-6 mx-10 my-2">
      <ProductControls />

      <FavoriteCount />

      <ProductSummary />

      <ProductList />
    </div>
  );
}
