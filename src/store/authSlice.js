// File: src/store/authSlice.js
// Remembers whether someone is logged in.
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    status: false,     // nobody is logged in at the start
    userData: null,    // no user details yet
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, action) => {
            state.status = true;
            state.userData = action.payload.userData;
        },
        logout: (state) => {
            state.status = false;
            state.userData = null;   // remove the old user's details
        },
    },
});

export const { login, logout } = authSlice.actions;   // for components
export default authSlice.reducer;                     // for the store
