import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchProducts = createAsyncThunk('product/fetchProducts', 
    async ({ storeId }, thunkAPI) => {
        try {
            const { data } = await axios.get('/api/products' + (storeId ? `?storeId=${storeId}` : ''))
            return data.products
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data)
        }
    }
)

const productSlice = createSlice({
    name: 'product',
    initialState: {
        list: [],
        status: 'idle',
        error: null,
    },
    reducers: {
        setProduct: (state, action) => {
            state.list = action.payload
        },
        clearProduct: (state) => {
            state.list = []
        }
    },
    extraReducers: (builder)=>{
        builder.addCase(fetchProducts.pending, (state) => {
            state.status = 'loading'
            state.error = null
        })
        builder.addCase(fetchProducts.fulfilled, (state, action)=>{
            state.list = action.payload
            state.status = 'succeeded'
            state.error = null
        })
        builder.addCase(fetchProducts.rejected, (state, action)=>{
            state.status = 'failed'
            state.error = action.payload || action.error?.message || 'Failed to fetch products'
        })
    }
})

export const { setProduct, clearProduct } = productSlice.actions

export default productSlice.reducer