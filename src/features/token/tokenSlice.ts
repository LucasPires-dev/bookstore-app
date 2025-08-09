import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Token {
    value: string | null
}

const initialState: Token = {
    value: null
}

const tokenSlice = createSlice({
    name: 'token',
    initialState,
    reducers: {
        addToken: (state, action: PayloadAction<string>) =>{
            state.value = action.payload
        },
        removeToken: (state) =>{
            state.value = null
        }
    }
})

export const {addToken, removeToken} = tokenSlice.actions
export default tokenSlice.reducer