import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: JSON.parse(localStorage.getItem("cart")) || [],
  totalAmount: 0,
  totalQuantity: 0,
};

const saveToLocalStorage = (cartItems) => {
  localStorage.setItem("cart", JSON.stringify(cartItems));
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.cartItems.find((x) => x.id === item.id);

      if (existing) {
        existing.qty += 1;
      } else {
        state.cartItems.push({ ...item, qty: 1 });
      }

      saveToLocalStorage(state.cartItems);
    },

    increment: (state, action) => {
      const item = state.cartItems.find((x) => x.id === action.payload);
      if (item) item.qty += 1;
      saveToLocalStorage(state.cartItems);
    },

    decrement: (state, action) => {
      const item = state.cartItems.find((x) => x.id === action.payload);
      if (item && item.qty > 1) {
        item.qty -= 1;
      } else {
        state.cartItems = state.cartItems.filter((x) => x.id !== action.payload);
      }
      saveToLocalStorage(state.cartItems);
    },

    removeItem: (state, action) => {
      state.cartItems = state.cartItems.filter((x) => x.id !== action.payload);
      saveToLocalStorage(state.cartItems);
    },

    calculateTotal: (state) => {
      let total = 0;
      let qty = 0;

      state.cartItems.forEach((x) => {
        total += x.price * x.qty;
        qty += x.qty;
      });

      state.totalAmount = total;
      state.totalQuantity = qty;
    },
  },
});

export const {
  addToCart,
  increment,
  decrement,
  removeItem,
  calculateTotal,
} = cartSlice.actions;

export default cartSlice.reducer;
