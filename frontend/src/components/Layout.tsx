import React, { ReactNode, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, Menu } from 'lucide-react';

interface LayoutProps {
    children: ReactNode;
}

import { useAuthStore } from '../store/auth.store';

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    const { isAuthenticated, user } = useAuthStore();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
        }
    };

    const handleUserClick = () => {
        if (isAuthenticated) {
            navigate('/profile');
        } else {
            navigate('/login');
        }
    };

    return (
        <div className="min-h-screen bg-background text-text font-sans">
            <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 shrink-0 mr-4">
                        <img src="/logo.png" alt="CineMatch" className="w-8 h-8" />
                        <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            CineMatch
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-6 mr-auto">
                        <Link to="/" className="text-text-muted hover:text-text transition-colors">Home</Link>
                        <Link to="/movies" className="text-text-muted hover:text-text transition-colors">Movies</Link>
                        <Link to="/tv" className="text-text-muted hover:text-text transition-colors">TV Shows</Link>
                        <Link to="/animation" className="text-text-muted hover:text-text transition-colors">Animation</Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        <form onSubmit={handleSearch} className="relative hidden sm:block">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="bg-white border border-white/10 rounded-full py-1.5 px-4 pl-10 text-sm text-black focus:outline-none focus:border-primary transition-colors w-48 focus:w-64"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                        </form>
                        <button className="sm:hidden p-2 hover:bg-white/10 rounded-full transition-colors">
                            <Search className="w-5 h-5" />
                        </button>
                        <button
                            onClick={handleUserClick}
                            className="p-2 hover:bg-white/10 rounded-full transition-colors relative"
                            title={isAuthenticated ? `Profile (${user?.name})` : 'Login'}
                        >
                            <User className={`w-5 h-5 ${isAuthenticated ? 'text-primary' : ''}`} />
                        </button>
                        <button className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors">
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                {children}
            </main>

            <footer className="bg-surface py-8 mt-12 border-t border-white/10">
                <div className="container mx-auto px-4 text-center text-text-muted text-sm">
                    <p>&copy; {new Date().getFullYear()} CineMatch. All rights reserved.</p>
                    <p className="mt-2 text-xs">Powered by OMDb API</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
