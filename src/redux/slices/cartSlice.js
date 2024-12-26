import { createSlice } from "@reduxjs/toolkit";

const initialCartState = {
  cart: [], // Array of items in the cart
};

const cartSlice = createSlice({
  name: "cart",
  initialState: initialCartState,
  reducers: {
    /**
     * Add an item to the cart.
     * @param {Object} action.payload - { id, name, price, image, stockQuantity, stockStatus }
     */
    addToCart: (state, action) => {
      const { id, name, price, image, stockQuantity, stockStatus, colorSize } = action.payload;
      const existingItem = state.cart.find((item) => item.id === id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cart.push({
          id,
          name,
          price,
          image,
          quantity: 1, // Default quantity for a new item
          stockQuantity,
          stockStatus,
          colorSize
        });
      }
    },

    /**
     * Remove an item from the cart by ID.
     * @param {string} action.payload - The ID of the item to remove.
     */
    removeFromCart: (state, action) => {
      const itemId = action.payload;
      state.cart = state.cart.filter((item) => item.id !== itemId);
    },

    /**
     * Increment the quantity of an item in the cart by ID.
     * @param {string} action.payload - The ID of the item to increment.
     */
    incrementQty: (state, action) => {
      const itemId = action.payload;
      const cartItem = state.cart.find((item) => item.id === itemId);

      if (cartItem) {
        cartItem.quantity += 1;
      }
    },

    /**
     * Decrement the quantity of an item in the cart by ID.
     * Does not allow quantity to drop below 0.
     * @param {string} action.payload - The ID of the item to decrement.
     */
    decrementQty: (state, action) => {
      const itemId = action.payload;
      const cartItem = state.cart.find((item) => item.id === itemId);

      if (cartItem) {
        cartItem.quantity = Math.max(0, cartItem.quantity - 1);
      }
    },

    /**
     * Reset the cart to an empty state.
     */
    resetCart: (state) => {
      state.cart = [];
    },
  },
});

// Export the actions and the reducer
export const { addToCart, removeFromCart, incrementQty, decrementQty, resetCart } = cartSlice.actions;
export default cartSlice.reducer;
