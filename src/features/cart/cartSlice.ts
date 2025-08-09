import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Cart, Product } from "../../types";


interface InitialState  {
    value: Cart[]
}

const initialState: InitialState = {
    value: []
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
        const existingItem = state.value.find(item => item.id === action.payload.id);
        if (existingItem) {
            existingItem.quantity += 1; // Incrementa a quantidade
        } else {
            state.value.push({ ...action.payload, quantity: 1 }); // Adiciona novo item
        }
    },

    updateQuantity: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
        const item = state.value.find(p => p.id === action.payload.id);
        if (item && action.payload.quantity > 0) {
            item.quantity = action.payload.quantity; // Atualiza para o valor digitado
        }
    },

    decrementProduct: (state, action: PayloadAction<number>) => {
        const item = state.value.find(p => p.id === action.payload);
        if (item) {
            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                state.value = state.value.filter(p => p.id !== action.payload);
            }
        }
    },

    removeCart: (state, action: PayloadAction<number>) => {
        state.value = state.value.filter(item => item.id !== action.payload);
    },

    cleanCart: (state) => {
        state.value = []
    }
}

})

export const {addProduct, removeCart, decrementProduct, updateQuantity, cleanCart} = cartSlice.actions
export default cartSlice.reducer