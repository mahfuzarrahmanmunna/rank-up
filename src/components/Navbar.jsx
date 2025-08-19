import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
                {/* Logo */}
                <h1 className="text-2xl font-bold text-blue-600">RankUp ⚡</h1>

                {/* Desktop Nav */}
                <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
                    <a href="#" className="hover:text-blue-600">Home</a>
                    <a href="#leaderboard" className="hover:text-blue-600">Leaderboard</a>
                    <a href="#add-user" className="hover:text-blue-600">Add User</a>
                </nav>

                {/* Mobile Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-gray-700 focus:outline-none"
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

            {/* Banner */}
            <div className="bg-blue-50 py-16 text-center">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                    Claim Points & Climb the Leaderboard 🏆
                </h2>
                <p className="text-gray-600 text-lg max-w-xl mx-auto">
                    Select your name, claim random points, and see your ranking update in real-time.
                </p>
            </div>
        </header>
    );
}

export default Navbar