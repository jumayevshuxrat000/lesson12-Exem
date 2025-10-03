import React from "react";
import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toggleWishlist } from "../../redux/wishlist-slice";
import { toast } from "react-hot-toast";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlist = useSelector((state) => state.wishlist.items);

  const isInWishlist = wishlist.some((item) => item.id === product.id);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
  };

  const addToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    toast.success("Product cartga qo'shildi");
  };

  return (
    <Link
      to={`/detail/${product.id}`}
      state={{ product }}
      className="cursor-pointer border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition p-4 w-60"
    >
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-contain"
        />
        <button
          onClick={handleWishlist}
          className="absolute top-2 right-2 bg-white rounded-full p-1 shadow"
        >
          <Heart size={18} fill={isInWishlist ? "red" : "white"} color="red" />
        </button>
      </div>

      <div className="flex flex-col justify-between h-50">
        <div className="mt-3">
          <div className="flex items-center gap-2">
            <p className="text-lg font-semibold text-gray-900">
              {product.price_new} {product.currency}
            </p>
            {product.price_old && (
              <p className="text-sm text-gray-400 line-through">
                {product.price_old}
              </p>
            )}
            {product.discount && (
              <p className="text-sm font-semibold text-pink-600">
                {product.discount}
              </p>
            )}
          </div>
          <p className="text-sm text-gray-600 mt-1 leading-tight line-clamp-2">
            {product.description}
          </p>
          <p className="text-sm text-blue-600 font-medium">{product.name}</p>
        </div>

        <div>
          <button
            onClick={(e) => addToCart(e, product)}
            className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            В корзину
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
