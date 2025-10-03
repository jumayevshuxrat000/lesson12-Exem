import React, { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://68a5b0d72a3deed2960e7566.mockapi.io/todo/order")
      .then((res) => res.json())
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(" Orderlarni olishda xato:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <div className="text-lg text-gray-600 animate-pulse">
          Yuklanmoqda...
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <div className="text-lg text-gray-600">
          Hozircha hech qanday buyurtma mavjud emas 😔
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-semibold text-center mb-10 text-indigo-700">
        Buyurtmalar tarixi
      </h2>

      <div className="space-y-8">
        {orders.map((order) => (
          <div
            key={order.id}
            className="border border-indigo-100 shadow-md rounded-2xl p-6 bg-white hover:shadow-lg transition"
          >
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h3 className="text-xl font-semibold text-indigo-600">
                Buyurtma № {order.order_number}
              </h3>
              <p className="text-sm text-gray-500">
                ID: <span className="font-medium">{order.id}</span>
              </p>
            </div>

            <div className="space-y-4">
              {order.data?.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border border-gray-200 rounded-xl p-3"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-20 h-20 object-contain rounded-lg"
                    />
                    <div>
                      <p className="font-medium text-gray-800">{item.title}</p>
                      <p className="text-sm text-gray-500">
                        {(item.price || item.price_new || 0).toLocaleString()}{" "}
                        so‘m × {item.qty || 1}
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold text-gray-700">
                    {(
                      (item.price || item.price_new || 0) * (item.qty || 1)
                    ).toLocaleString()}{" "}
                    so‘m
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t mt-5 pt-3 flex justify-between text-sm text-gray-600">
              <div>
                <p>
                  <span className="font-medium">F.I.O:</span>{" "}
                  {order.customer?.full_name || "—"}
                </p>
                <p>
                  <span className="font-medium">Manzil:</span>{" "}
                  {order.customer?.address || "—"}
                </p>
                <p>
                  <span className="font-medium">Telefon:</span>{" "}
                  {order.customer?.phone_number || "—"}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-lg text-indigo-600">
                  Jami: {(order.price || 0).toLocaleString()} so‘m
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
