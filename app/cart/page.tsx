"use client";

import { useCart } from "../components/cart-context";
import { X } from "lucide-react";

export default function CheckoutComponent() {
  const { cart, onRemove } = useCart();
  const totalCost = cart.reduce((sum, item) => sum + item.count * item.cost, 0).toFixed(2);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-2xl p-8 space-y-8">
        {cart.length === 0 ? (
          <div className="text-center space-y-4">
            <h1 className="font-bold text-4xl">Your Cart is Empty</h1>
          </div>
        ) : (
          <>
            <h1 className="font-bold text-4xl text-center">Order Details</h1>

            {cart.map((item, index) => (
              <div
                key={index}
                className="border p-5 rounded-lg flex flex-col gap-3 bg-gray-50"
              >
                <div className="flex justify-between items-center">
                  <div className="flex gap-3">
                    <span className="font-semibold">{item.count}</span>
                    <span>{item.name}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-semibold">
                      ${(item.cost * item.count).toFixed(2)}
                    </span>

                    <button className="cursor-pointer" onClick={() => onRemove(index)}>
                      <X size={20} />
                    </button>
                  </div>
                </div>

                <p className="text-gray-600">{item.size}</p>
              </div>
            ))}

            <div className="text-right text-xl font-bold">
              Total: ${totalCost}
            </div>

            <button className="w-60 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg text-lg shadow cursor-pointer">
              Proceed to Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
