// checkoutSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialCheckoutState = {
  currentStep: 1,
  formData: {
    fullName: "",
    email: "",
    phone: "",
    address: "",
    state: "",
    city: "",
    country: "",
    zipCode: "",
    couponData: null,
    totalAmount: 0,
  },
};

const checkoutSlice = createSlice({
  name: "checkout",
  initialState: initialCheckoutState,
  reducers: {
    updateCheckoutStep: (state, action) => {
      if (typeof action.payload === "number") {
        state.currentStep = action.payload;
      } else {
        console.error("Invalid checkout step value");
      }
    },
    updateCheckoutFormData: (state, action) => {
      if (state.formData) {
        state.formData = { ...state.formData, ...action.payload };
      } else {
        console.error("Checkout formData is missing or undefined");
      }
    },
    setCouponData: (state, action) => {
      if (state.formData) {
        state.formData.couponData = action.payload;
      } else {
        console.error("formData is undefined, unable to set coupon data");
      }
    },
    setTotalAmount: (state, action) => {
      if (state.formData) {
        const totalAmount = action.payload || 0;
        state.formData.totalAmount = totalAmount;
      } else {
        console.error("formData is undefined, unable to set total amount");
      }
    },
    resetCheckout: (state) => {
      state.currentStep = initialCheckoutState.currentStep;
      state.formData = { ...initialCheckoutState.formData };
    },
  },
});

export const { updateCheckoutStep, updateCheckoutFormData, setCouponData, setTotalAmount, resetCheckout } = checkoutSlice.actions;
export default checkoutSlice.reducer;
