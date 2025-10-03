import React, { useState, useEffect } from "react";

export default function OrderForm() {
  const [formData, setFormData] = useState({
    full_name: "",
    name: "",
    surname: "",
    address: "",
    phone_number: "",
  });

  const [cartItems, setCartItems] = useState([]);
  const [orderNumber, setOrderNumber] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const totalPrice = cartItems.reduce(
      (sum, item) => sum + item.price_new * item.qty,
      0
    );

    const orderData = {
      id: Date.now(),
      order_number: orderNumber,
      data: cartItems.map((item) => ({
        id: item.id,
        img: item.image,
        price: item.price_new,
        title: item.name,
        qty: item.qty,
      })),
      price: totalPrice,
      customer: {
        full_name: formData.full_name,
        name: formData.name,
        surname: formData.surname,
        address: formData.address,
        phone_number: formData.phone_number,
      },
    };

    try {
      const res = await fetch(
        "https://68a5b0d72a3deed2960e7566.mockapi.io/todo/order",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderData),
        }
      );

      if (!res.ok) throw new Error("Serverga yuborishda xatolik!");

      alert(" Buyurtma muvaffaqiyatli yuborildi!");
      localStorage.removeItem("cart");
      setFormData({
        full_name: "",
        name: "",
        surname: "",
        address: "",
        phone_number: "",
      });
      setCartItems([]);
    } catch (err) {
      alert(" Xatolik: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-semibold mb-8 text-indigo-700 text-center">
        🛍 Buyurtma ma’lumotlari
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg border border-indigo-100"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2 text-indigo-700">
              Ism
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border border-indigo-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-indigo-700">
              Familiya
            </label>
            <input
              type="text"
              name="surname"
              value={formData.surname}
              onChange={handleChange}
              required
              className="w-full border border-indigo-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2 text-indigo-700">
              To‘liq ism (Full name)
            </label>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              required
              className="w-full border border-indigo-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2 text-indigo-700">
              Manzil
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full border border-indigo-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-2 text-indigo-700">
              Telefon raqami
            </label>
            <input
              type="tel"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              required
              placeholder="+998901234567"
              className="w-full border border-indigo-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full mt-6 bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition ${
            loading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Yuborilmoqda..." : "Buyurtmani yuborish"}
        </button>
      </form>
      <div className="mt-10 bg-white p-6 rounded-2xl shadow-md border border-indigo-100">
        <h3 className="text-xl font-semibold mb-4 text-indigo-700">
          Savatdagi mahsulotlar:
        </h3>

        {cartItems.length === 0 ? (
          <p className="text-gray-500">Savat hozircha bo‘sh.</p>
        ) : (
          <ul className="divide-y divide-indigo-100">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-4 hover:bg-indigo-50 rounded-lg transition"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-contain rounded-lg border border-indigo-100 bg-indigo-50"
                  />
                  <div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-sm text-gray-600">
                      {item.price_new.toLocaleString()} so‘m × {item.qty}
                    </p>
                  </div>
                </div>
                <span className="font-semibold text-indigo-700">
                  {(item.price_new * item.qty).toLocaleString()} so‘m
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
