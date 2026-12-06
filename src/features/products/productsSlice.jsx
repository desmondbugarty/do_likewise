import { createSlice, createAsyncThunk, isAction } from "@reduxjs/toolkit";


export const fetchAllProducts = createAsyncThunk (
    "products/fetchAllProducts",
    async(_, thunkAPI) => {

         try {
              const avail = await fetch("http://localhost:4000/api/products", {
                method: "GET",
                credentials: "include"
              });
        
              const data = await avail.json();
        
              if (!avail.ok) {
                return thunkAPI.rejectWithValue(data.message);
              }
             return data.products;
        
            } catch (error) {
                return thunkAPI.rejectWithValue(error.message);
            }

    }
)
const productSlice = createSlice ({
    name: "products",
    initialState: {
        products: null,
        status: "idle",
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchAllProducts.pending, (state) => {
            state.status = "loading";
            state.error = null;
        }).addCase(fetchAllProducts.fulfilled,(state,action) => {
            state.products = action.payload;
            state.status = "succeeded";
        }).addCase(fetchAllProducts.rejected,(state,action) => {
            state.status = "failed";
            state.error = action.error.message
        });
    }


});

export default productSlice.reducer;