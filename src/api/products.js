export async function fetchProducts() {
  const response = await fetch("https://dummyjson.com/products");

  if (!response.ok) throw new Error("Failed to fetch Products");

  const data = await response.json();

  return data.products;
}

export async function fetchCategories() {
  const response = await fetch("https://dummyjson.com/products/category-list");

  if (!response.ok) throw new Error("Failed to fetch Product Categories");

  const data = await response.json();

  return data;
}
