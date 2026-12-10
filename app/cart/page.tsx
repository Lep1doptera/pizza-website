"use client";

import { useCart } from "../components/cart-context";

export default function CheckoutComponent() {
  const { cart } = useCart();
  const totalCost = cart.reduce((sum, item) => sum + item.cost, 0).toFixed(2);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-2xl p-8 space-y-8">
        <h1 className="font-bold text-4xl text-center">Order Details</h1>

        {cart.map((item, index) => (
          <div
            key={index}
            className="border p-5 rounded-lg flex flex-col gap-3 bg-gray-50"
          >
            <div className="flex justify-between">
              <div className="flex gap-3">
                <span className="font-semibold">{item.count}</span>
                <span>{item.name}</span>
              </div>
              <span className="font-semibold">${item.cost.toFixed(2)}</span>
            </div>

            <p className="text-gray-600">{item.size}</p>
            {/* <p className="text-gray-600">Customs?</p> */}

            <div className="flex gap-4">
              <button className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600">
                Edit
              </button>
              <button className="bg-red-700 text-white px-4 py-1 rounded hover:bg-red-600">
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="text-right text-xl font-bold">
          Total: ${totalCost}
        </div>

        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg text-lg shadow">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
