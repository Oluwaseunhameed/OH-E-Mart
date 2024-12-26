"use client";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import checkoutReducer from "./slices/checkoutSlice";
import wishlistReducer from "./slices/wishlistSlice"; // Import wishlist slice

// Load the state from localStorage, including wishlist
const loadState = () => {
  if (typeof window !== "undefined") {
    try {
      const serializedState = localStorage.getItem("appState");
      if (serializedState) {
        return JSON.parse(serializedState);
      }
    } catch (err) {
      console.error("Could not load state from localStorage", err);
    }
  }
  return undefined;
};

// Save state to localStorage
const saveState = (state) => {
  if (typeof window !== "undefined") {
    try {
      const serializedState = JSON.stringify(state);
      localStorage.setItem("appState", serializedState); // Save entire state
    } catch (err) {
      console.error("Could not save state to localStorage", err);
    }
  }
};

// Preload state if available
const preloadedState = loadState();

// Create the Redux store
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    checkout: checkoutReducer,
    wishlist: wishlistReducer, // Add wishlist reducer
  },
  preloadedState,
});

// Save the state to localStorage whenever it changes
store.subscribe(() => {
  saveState({
    cart: store.getState().cart,
    checkout: store.getState().checkout,
    wishlist: store.getState().wishlist, // Save wishlist state
  });
});

// Function to clear state and localStorage
export const resetState = () => {
  store.dispatch({ type: 'wishlist/clearWishlist' }); // Clear wishlist state
  // store.dispatch({ type: 'cart/clearCart' }); // Clear cart state (if you want)
  // store.dispatch({ type: 'checkout/clearCheckout' }); // Clear checkout state (if you want)
  // localStorage.removeItem("appState"); // Clear the entire localStorage
};

export default store;
