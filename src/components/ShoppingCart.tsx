import { CreditCard, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

const PAYMENT_MODES = [
  { id: "credit-card", label: "Credit Card" },
  { id: "debit-card", label: "Debit Card" },
  { id: "paypal", label: "PayPal" },
  { id: "cod", label: "Cash on Delivery" },
] as const;

export const ShoppingCartSidebar = () => {
  const {
    cartItems,
    totalAmount,
    isCartOpen,
    closeCart,
    increment,
    decrement,
    removeFromCart,
  } = useCart();

  const [paymentMode, setPaymentMode] = useState<string>(PAYMENT_MODES[0].id);

  if (!isCartOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-40"
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
        role="dialog"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <ShoppingBag size={22} className="text-gray-700" />
            <h2 className="text-lg font-bold text-gray-900">Your Cart</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cartItems.length === 0 ? (
            <p className="text-center text-gray-500 py-12">Your cart is empty.</p>
          ) : (
            <ul className="space-y-3">
              {cartItems.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3 p-3 rounded-lg border border-gray-200 bg-gray-50"
                >
                  <div className="w-16 h-16 shrink-0 rounded-md overflow-hidden bg-white border border-gray-200">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      ${item.price.toFixed(2)} each
                    </p>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => decrement(item.id)}
                          className="w-7 h-7 rounded border border-gray-300 text-gray-700 text-sm hover:bg-white"
                        >
                          −
                        </button>
                        <span className="text-sm font-semibold w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => increment(item.id)}
                          className="w-7 h-7 rounded border border-gray-300 text-gray-700 text-sm hover:bg-white"
                        >
                          +
                        </button>
                      </div>

                      <p className="text-sm font-bold text-blue-600">
                        ${item.lineTotal.toFixed(2)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs text-red-500 hover:text-red-700 mt-1"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-gray-200 px-5 py-4 space-y-4 bg-white">
          <div className="flex items-center justify-between">
            <span className="text-gray-700 font-medium">Total Amount</span>
            <span className="text-xl font-bold text-gray-900">
              ${totalAmount.toFixed(2)}
            </span>
          </div>

          <div>
            <label
              htmlFor="payment-mode"
              className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2"
            >
              <CreditCard size={16} />
              Payment Mode
            </label>
            <select
              id="payment-mode"
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {PAYMENT_MODES.map((mode) => (
                <option key={mode.id} value={mode.id}>
                  {mode.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            disabled={cartItems.length === 0}
            className="w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Place Order (Dummy)
          </button>
        </div>
      </aside>
    </>
  );
};
