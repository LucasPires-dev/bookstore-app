// src/features/products/productsSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { API_URL } from "../../config";

interface Category {
  title: string;
  slug: string;
  description: string;
  active: boolean;
}

export interface Product {
  id: number;
  title: string;
  author: string;
  description: string;
  price: number;
  active: boolean;
  category: Category[];
}

interface ApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Product[];
  currentPage: number; // Adicionado manualmente
}

interface ProductsState {
  products: Product[];
  count: number;
  next: string | null;
  previous: string | null;
  loading: boolean;
  error: string | null;
  currentPage: number;
}

const initialState: ProductsState = {
  products: [],
  count: 0,
  next: null,
  previous: null,
  loading: false,
  error: null,
  currentPage: 1,
};

// ✅ thunk com tipagem correta
export const fetchProducts = createAsyncThunk<ApiResponse, number>(
  'products/fetchProducts',
  async (page: number) => {
    const response = await axios.get(`${API_URL}/api/products/?page=${page}`);
    return {
      ...response.data,
      currentPage: page, // Adicionamos manualmente à resposta
    };
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.results;
        state.count = action.payload.count;
        state.next = action.payload.next;
        state.previous = action.payload.previous;
        state.currentPage = action.payload.currentPage;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Erro ao buscar produtos';
      });
  }
});

export default productsSlice.reducer;
