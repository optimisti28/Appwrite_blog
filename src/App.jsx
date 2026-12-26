// File: src/App.jsx
// When the app opens, find out who is logged in and save it in the store.
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router";
import authService from "./appwrite/auth";
import { login, logout } from "./store/authSlice";
import { Header, Footer } from "./components";

function App() {
    const [loading, setLoading] = useState(true);   // Appwrite takes time
    const dispatch = useDispatch();                 // sends actions to the store

    useEffect(() => {
        authService
            .getCurrentUser()
            .then((userData) => {
                if (userData) {
                    dispatch(login({ userData }));
                } else {
                    dispatch(logout());
                }
            })
            .finally(() => setLoading(false));      // runs on success or failure
    }, [dispatch]);                                 // runs when the app opens

    if (loading) return null;                       // show nothing while waiting

    return (
        <div className="min-h-screen flex flex-wrap content-between bg-gray-400">
            <div className="w-full block">
                <Header />
                <main><Outlet />   {/* the current page appears here */}</main>
                <Footer />
            </div>
        </div>
    );
}

export default App;
