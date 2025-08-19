import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className={`fixed w-full top-0 z-50 transition-all duration-300 
            ${scrolled ? "bg-white shadow-md" : "bg-transparent"}`}>
            <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-4">
                {/* Logo */}
                <h1 className={`text-2xl font-bold ${scrolled ? "text-blue-600" : "text-white"}`}>
                    RankUp ⚡
                </h1>

                {/* Desktop Nav */}
                <nav className={`hidden md:flex gap-6 font-medium transition-colors 
                    ${scrolled ? "text-gray-700" : "text-white"}`}>
                    <a href="#" className="hover:text-blue-600">Home</a>
                    <a href="#leaderboard" className="hover:text-blue-600">Leaderboard</a>
                    <a href="#add-user" className="hover:text-blue-600">Add User</a>
                </nav>

                {/* Mobile Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`md:hidden focus:outline-none 
                        ${scrolled ? "text-gray-700" : "text-white"}`}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-white shadow-lg">
                    <nav className="flex flex-col space-y-2 px-4 py-3 text-gray-700 font-medium">
                        <a href="#" className="hover:text-blue-600">Home</a>
                        <a href="#leaderboard" className="hover:text-blue-600">Leaderboard</a>
                        <a href="#add-user" className="hover:text-blue-600">Add User</a>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navbar;
