import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../features/products/productsSlice";
import userReducer from "../features/authentication/authSlice";

const store = configureStore ({
  reducer: {
    products: productReducer, 
    auth: userReducer
    
  }
});

export default store;