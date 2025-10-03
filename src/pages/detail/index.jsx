import React from "react";
import { useLocation, useParams } from "react-router-dom";

const Detail = () => {
  const { id } = useParams();
  const location = useLocation();
  const product = location.state?.product; 

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto p-6 text-center">
        <h2 className="text-2xl font-bold">Mahsulot topilmadi</h2>
        <p className="text-gray-600 mt-2">ID: {id}</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
      <div className="flex justify-center items-center">
        <img
          src={product.image || "https://via.placeholder.com/400"}
          alt={product.name}
          className="w-full max-w-md object-contain rounded-lg shadow"
        />
      </div>
      <div className="flex flex-col justify-center">
        <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
        <p className="text-gray-600 mt-4">{product.description}</p>

        <div className="mt-6 flex items-center gap-4">
          <span className="text-2xl font-bold text-blue-600">
            {product.price_new} {product.currency}
          </span>
          {product.price_old && (
            <span className="text-lg text-gray-400 line-through">
              {product.price_old}
            </span>
          )}
          {product.discount && (
            <span className="text-sm text-pink-600 font-semibold">
              {product.discount}
            </span>
          )}
        </div>
        <div className="mt-8 flex gap-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            В корзину
          </button>
          <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition">
            В избранное
          </button>
        </div>
      </div>
    </div>
  );
};

export default Detail;
