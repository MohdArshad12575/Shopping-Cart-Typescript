import { useMemo, useState } from "react";
import { Navbar } from "../components/Navbar";
import { ProductCard } from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import productData from "../data/products.json";
import type { ProductData } from "../types/product";

const { categories, products } = productData as ProductData;

function Store() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const {
    getQuantity,
    addToCart,
    increment,
    decrement,
    removeFromCart,
  } = useCart();

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return products;
    return products.filter((product) => product.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Store</h1>

          <div className="flex items-center gap-2 sm:ml-auto">
            <label htmlFor="category" className="text-sm font-medium text-gray-700">
              Category:
            </label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500 py-12">
            No products found in this category.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                quantity={getQuantity(product.id)}
                onAddToCart={addToCart}
                onIncrement={increment}
                onDecrement={decrement}
                onRemove={removeFromCart}
              />
            ))}
          </div>
        )}
      </main>
    </>
  );
}

export default Store;
