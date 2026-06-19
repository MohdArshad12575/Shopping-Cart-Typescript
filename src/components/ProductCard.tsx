import { Minus, Plus, Trash2 } from "lucide-react";
import type { Product } from "../types/product";

type ProductCardProps = {
  product: Product;
  quantity: number;
  onAddToCart: (id: number) => void;
  onIncrement: (id: number) => void;
  onDecrement: (id: number) => void;
  onRemove: (id: number) => void;
};

export const ProductCard = ({
  product,
  quantity,
  onAddToCart,
  onIncrement,
  onDecrement,
  onRemove,
}: ProductCardProps) => {
  const inCart = quantity > 0;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
      <div className="aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 flex flex-col flex-1 gap-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-lg">{product.name}</h3>
          <p className="text-blue-600 font-bold text-xl mt-1">
            ${product.price.toFixed(2)}
          </p>
        </div>

        {!inCart ? (
          <button
            type="button"
            onClick={() => onAddToCart(product.id)}
            className="w-full py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Add to Cart
          </button>
        ) : (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onDecrement(product.id)}
                aria-label={`Decrease quantity of ${product.name}`}
                className="p-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                <Minus size={18} />
              </button>

              <span className="font-semibold text-gray-900 min-w-[2rem] text-center">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => onIncrement(product.id)}
                aria-label={`Increase quantity of ${product.name}`}
                className="p-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                <Plus size={18} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onRemove(product.id)}
              className="w-full py-2 px-4 flex items-center justify-center gap-2 border border-red-300 text-red-600 font-medium rounded-lg hover:bg-red-50 transition-colors duration-200"
            >
              <Trash2 size={16} />
              Remove
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
