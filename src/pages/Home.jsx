import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router";
import Banner from "../components/Banner";

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen">
            <div>
                {/* Navbar */}
                <Navbar />

                {/* banner section */}
                <Banner />
            </div>

            {/* Main Content (Outlet) */}
            <main className="flex-grow">
                <Outlet />
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default Home;
