import { configureStore } from "@reduxjs/toolkit";
import product_slice from "./slices/productSlice"

export const storeRedux = configureStore({
    reducer: {
        products: product_slice
    }
})