import React from "react";
import { useSelector } from "react-redux";
import WishlistCard from "../../components/wishlist-card";

const Wishlist = () => {
  const wishlist = useSelector((state) => state.wishlist.items);

  return (
    <div className="container p-6">
      <h2 className="text-2xl font-bold mb-4">My Wishlist</h2>

      {wishlist.length === 0 ? (
        <p className="text-gray-500">Hozircha sevimli mahsulotlar yo‘q 😊</p>
      ) : (
        <div className="grid grid-cols-4 gap-4">
          {wishlist.map((item) => (
            <WishlistCard key={item.id} product={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
