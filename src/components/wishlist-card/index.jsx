import React from "react";
import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../../redux/wishlist-slice";

const WishlistCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist?.items ?? []);

  if (!product) return null;

  const getId = (obj) => obj?.id ?? obj?._id ?? null;
  const productId = getId(product);

  const isInWishlist =
    Array.isArray(wishlist) && productId
      ? wishlist.some((item) => getId(item) === productId)
      : false;

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
  };

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition p-4 w-60 bg-white">
      <div className="relative">
        <img
          src={product.image }
          alt={product.name}
          className="w-full h-48 object-contain"
        />
        <button
          onClick={handleWishlist}
          className="absolute top-2 right-2 bg-white rounded-full p-1 shadow"
        >
          <Heart
            size={18}
            fill={isInWishlist ? "red" : "white"}
            color="red"
          />
        </button>
      </div>

      <div className="flex flex-col justify-between h-50">
        <div className="mt-3">
          <div className="flex items-center gap-2 flex-wrap">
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

          <p className="text-sm text-gray-600 mt-1 leading-tight">
            {product.description}
          </p>
          <p className="text-sm text-blue-600 font-medium">
            {product.name}
          </p>
        </div>

        <div>
          <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            В корзину
          </button>
        </div>
      </div>
    </div>
  );
};

export default WishlistCard;
