import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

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

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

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

    console.log(" Yuborilayotgan obyekt:", orderData);
    // toast.success("Buyurtma yuborildi!");
    localStorage.removeItem("cart");
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-semibold mb-6">Buyurtma ma’lumotlari</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Ism</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Familiya</label>
            <input
              type="text"
              name="surname"
              value={formData.surname}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">
              To‘liq ism (Full name)
            </label>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">
              Manzil (Address)
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">
              Telefon raqami
            </label>
            <input
              type="tel"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              required
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700"
        >
          Buyurtmani yuborish
        </button>
      </form>
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-3">Savatdagi mahsulotlar:</h3>
        {cartItems.length === 0 ? (
          <p className="text-gray-500">Savat bo‘sh.</p>
        ) : (
          <ul className="space-y-3">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between border rounded-md p-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-contain"
                  />
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-600">
                      {item.price_new.toLocaleString()} so‘m × {item.qty}
                    </p>
                  </div>
                </div>
                <span className="font-semibold">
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
