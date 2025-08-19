const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 mt-12">
            <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
                {/* Left Section */}
                <div>
                    <h2 className="text-2xl font-bold text-white">RankUp ⚡</h2>
                    <p className="mt-3 text-sm text-gray-400">
                        Claim points, climb the leaderboard, and compete with friends in real-time.
                    </p>
                </div>

                {/* Links Section */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-blue-400">Home</a></li>
                        <li><a href="#leaderboard" className="hover:text-blue-400">Leaderboard</a></li>
                        <li><a href="#add-user" className="hover:text-blue-400">Add User</a></li>
                    </ul>
                </div>

                {/* Contact Section */}
                <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
                    <p>Email: <a href="mailto:info@rankup.com" className="hover:text-blue-400">info@rankup.com</a></p>
                    <p className="mt-2">© {new Date().getFullYear()} RankUp. All rights reserved.</p>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="bg-gray-800 text-center py-3 text-sm text-gray-400">
                Made with ❤️ using React & TailwindCSS
            </div>
        </footer>
    );
}

export default Footer