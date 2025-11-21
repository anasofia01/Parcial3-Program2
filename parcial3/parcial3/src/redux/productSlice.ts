import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type Product } from '../types/types';

interface ProductState {
  items: Product[];
}

const initialState: ProductState = { items: [] };

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
    },
    addProduct: (state, action: PayloadAction<Product>) => {
      state.items.push(action.payload);
    },
    deleteProduct: (state, action: PayloadAction<number | string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
  },
});

export const { setProducts, addProduct, deleteProduct } = productSlice.actions;
export default productSlice.reducer;
