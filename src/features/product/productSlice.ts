import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../../types";
import type { RootState } from "../../store";

interface InitialState {
    value : Product;
}

const initialState : InitialState = {
    value: {
        id: 0,
        title: "",
        author: "",
        description: "",
        price: 0,
        active: false,
        category: []
    }
}

const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        update: (state, action: PayloadAction<Product>) => {
            state.value = {
                id: action.payload.id,
                title: action.payload.title,
                author: action.payload.author,
                description: action.payload.description,
                price: action.payload.price,
                active: action.payload.active,
                category: action.payload.category
            }
        }
    }
})

export const { update } = productSlice.actions
export default productSlice.reducer