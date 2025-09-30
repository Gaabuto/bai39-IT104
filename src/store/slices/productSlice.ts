import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getAllProduct = createAsyncThunk("getAllProduct", async () => {
    const response = await axios.get("http://localhost:8080/products");
    return response.data
})

export const addProduct = createAsyncThunk("addProduct", async (newProduct: any) => {
    const response = await axios.post(`http://localhost:8080/products`, newProduct);
    return response.data
})

export const deleteProduct = createAsyncThunk("deleteProduct", async (id: number) => {
    const response = await axios.delete(`http://localhost:8080/products/${id}`);
    return id
})

const productSlice = createSlice({
    name: "product",
    initialState: {
        products: [] as any[]
    },
    reducers: {

    },

    extraReducers: (builder) => {
        builder
            .addCase(getAllProduct.pending, () => {
                console.log("Đang xử lý");
            })

            .addCase(getAllProduct.fulfilled, (state, action) => {
                console.log("Thành công", action.payload);
                state.products = action.payload
            })

            .addCase(addProduct.fulfilled, (state: any, action: any) => {
                state.products.push(action.payload);
            })

            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.products = state.products.filter(p => p.id !== action.payload);
            })
    }
})

export default productSlice.reducer