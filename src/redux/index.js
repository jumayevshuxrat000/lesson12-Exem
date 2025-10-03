import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./card-slice";  
import wishlistReducer from "./wishlist-slice";
import orderReducer from "./order-slice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    order: orderReducer,
  },
});
