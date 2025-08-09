// src/app/store.ts
import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../features/products/productsSlice';
import productSlice from '../features/product/productSlice';
import cartSlice from '../features/cart/cartSlice';
import tokenSlice from '../features/token/tokenSlice';

export const store = configureStore({
  reducer: {
    product: productSlice,
    products: productsReducer,
    cart: cartSlice,
    token: tokenSlice
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
