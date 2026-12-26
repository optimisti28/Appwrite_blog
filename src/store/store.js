// File: src/store/store.js
// One place to keep data that many parts of the app need.
import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";

const store = configureStore({
    reducer: {
        auth: authSlice,   // the login section of the store
    },
});

export default store;
