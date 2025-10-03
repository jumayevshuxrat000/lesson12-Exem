import React, { useEffect, useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(data);
  }, []);

  const updateLocalStorage = (newCart) => {
    setCartItems(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const increment = (id) => {
    const updated = cartItems.map((item) =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    );
    updateLocalStorage(updated);
  };

  const decrement = (id) => {
    const updated = cartItems
      .map((item) =>
        item.id === id ? { ...item, qty: Math.max(item.qty - 1, 1) } : item
      )
      .filter((item) => item.qty > 0);
    updateLocalStorage(updated);
  };

  const removeItem = (id) => {
    const updated = cartItems.filter((item) => item.id !== id);
    updateLocalStorage(updated);
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price_new * item.qty,
    0
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 flex gap-6">
      <div className="flex-1 bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold mb-4">
          Savat{" "}
          <span className="text-gray-500 text-sm">
            ({cartItems.length} ta mahsulot)
          </span>
        </h2>

        {cartItems.length === 0 ? (
          <p className="text-gray-500 text-center">Savat bo‘sh 😔</p>
        ) : (
          <div className="space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b pb-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-contain rounded-lg border"
                  />
                  <div>
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-gray-600 text-sm">
                      {item.price_new.toLocaleString()} {item.currency}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decrement(item.id)}
                    className="w-8 h-8 flex items-center justify-center rounded bg-gray-100 hover:bg-gray-200"
                  >
                    −
                  </button>
                  <span className="w-6 text-center">{item.qty}</span>
                  <button
                    onClick={() => increment(item.id)}
                    className="w-8 h-8 flex items-center justify-center rounded bg-gray-100 hover:bg-gray-200"
                  >
                    +
                  </button>
                </div>
                <div className="text-right">
                  <p className="font-semibold">
                    {(item.price_new * item.qty).toLocaleString()}{" "}
                    {item.currency}
                  </p>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 text-sm mt-1 hover:underline flex gap-2 items-center"
                  >
                    <FaTrashAlt />
                    delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="w-80 bg-white rounded-xl shadow-sm p-6 h-fit">
        <h3 className="text-lg font-semibold mb-4">Umumiy</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Mahsulotlar ({cartItems.length} dona)</span>
            <span>{totalPrice.toLocaleString()} so‘m</span>
          </div>
          <div className="flex justify-between">
            <span>Chegirma</span>
            <span>0 so‘m</span>
          </div>
          <div className="flex justify-between">
            <span>Yetkazib berish</span>
            <span className="text-green-600">Bepul</span>
          </div>
        </div>

        <div className="border-t mt-4 pt-4 flex justify-between font-bold text-base">
          <span>Jami:</span>
          <span>{totalPrice.toLocaleString()} so‘m</span>
        </div>

        <button
          onClick={() => navigate("/order")}
          className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700"
        >
          Buyurtmani rasmiylashtirish
        </button>

        <label className="flex items-start gap-2 mt-4 text-xs text-gray-600">
          <input type="checkbox" defaultChecked className="mt-1" />
          Savdo maydonchasidan foydalanish va qaytarish qoidalari bilan roziman
        </label>
      </div>
    </div>
  );
}
