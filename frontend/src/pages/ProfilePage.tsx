import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { useAuthStore } from '../store/auth.store';
import { useWatchlistStore } from '../store/watchlist.store';
import { Mail, LogOut, Edit2, X, Calendar } from 'lucide-react';
import noPoster from '../assets/no-poster.png';

const ProfilePage: React.FC = () => {
    const { user, logout, updateUser } = useAuthStore();
    const { items: watchlist } = useWatchlistStore();
    const navigate = useNavigate();

    // Edit Modal State
    const [isEditing, setIsEditing] = useState(false);
    const [newName, setNewName] = useState(user?.name || '');
    const [newAvatar, setNewAvatar] = useState(user?.avatar || '');

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleSaveProfile = (e: React.FormEvent) => {
        e.preventDefault();
        updateUser({ name: newName, avatar: newAvatar });
        setIsEditing(false);
    };

    if (!user) {
        navigate('/login');
        return null;
    }

    return (
        <Layout>
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Profile Header */}
                <div className="bg-surface p-8 rounded-2xl shadow-xl border border-white/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4">
                        <button
                            onClick={() => setIsEditing(true)}
                            className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors text-white"
                            title="Edit Profile"
                        >
                            <Edit2 className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                        {/* Avatar */}
                        <div className="shrink-0 relative">
                            {user.avatar ? (
                                <img
                                    src={user.avatar}
                                    alt={user.name}
                                    className="w-32 h-32 rounded-full object-cover border-4 border-primary shadow-lg"
                                />
                            ) : (
                                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-5xl font-bold text-white shadow-lg border-4 border-white/10">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                            )}
                        </div>

                        {/* User Info */}
                        <div className="text-center md:text-left space-y-4 flex-1">
                            <div>
                                <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">{user.name}</h1>
                                <div className="flex items-center justify-center md:justify-start gap-4 text-text-muted mt-2">
                                    <div className="flex items-center gap-1.5">
                                        <Mail className="w-4 h-4" />
                                        <span>{user.email}</span>
                                    </div>
                                    {user.joinedAt && (
                                        <div className="flex items-center gap-1.5">
                                            <Calendar className="w-4 h-4" />
                                            <span>Joined {user.joinedAt}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="inline-flex items-center space-x-2 text-red-500 hover:text-red-400 transition-colors px-4 py-2 rounded-lg hover:bg-red-500/10 border border-red-500/20"
                            >
                                <LogOut className="w-4 h-4" />
                                <span>Sign Out</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Watchlist Section */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold border-l-4 border-primary pl-4">My Watchlist</h2>

                    {watchlist.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {watchlist.map((item) => (
                                <Link key={item.imdbID} to={`/${item.Type === 'series' ? 'tv' : 'movie'}/${item.imdbID}`}>
                                    <div className="group relative bg-surface rounded-xl overflow-hidden transition-transform hover:scale-105 duration-300 shadow-lg">
                                        <img
                                            src={item.Poster !== 'N/A' ? item.Poster : noPoster}
                                            alt={item.Title}
                                            className="aspect-[2/3] w-full object-cover"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                                            <h3 className="font-bold text-sm truncate">{item.Title}</h3>
                                            <div className="flex items-center justify-between text-xs mt-1 text-gray-300">
                                                <span className="capitalize">{item.Type}</span>
                                                <span>{item.Year}</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-surface rounded-2xl p-12 text-center border border-white/5">
                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Calendar className="w-8 h-8 text-text-muted" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Your watchlist is empty</h3>
                            <p className="text-text-muted mb-6">Start adding movies and shows to keep track of what you want to watch.</p>
                            <Link to="/movies" className="bg-primary hover:bg-red-700 text-white px-6 py-2 rounded-full transition-colors">
                                Browse Movies
                            </Link>
                        </div>
                    )}
                </div>

                {/* Edit Profile Modal */}
                {isEditing && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-surface w-full max-w-md rounded-2xl shadow-2xl border border-white/10 overflow-hidden animate-in fade-in zoom-in duration-200">
                            <div className="p-6 border-b border-white/10 flex justify-between items-center">
                                <h3 className="text-xl font-bold">Edit Profile</h3>
                                <button onClick={() => setIsEditing(false)} className="text-text-muted hover:text-white transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleSaveProfile} className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-text-muted mb-1.5">Full Name</label>
                                    <input
                                        type="text"
                                        value={newName}
                                        onChange={(e) => setNewName(e.target.value)}
                                        className="w-full bg-background border border-white/10 rounded-lg py-2.5 px-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                                        placeholder="Enter your name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-text-muted mb-1.5">Avatar URL (Optional)</label>
                                    <input
                                        type="url"
                                        value={newAvatar}
                                        onChange={(e) => setNewAvatar(e.target.value)}
                                        className="w-full bg-background border border-white/10 rounded-lg py-2.5 px-4 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                                        placeholder="https://example.com/avatar.jpg"
                                    />
                                    <p className="text-xs text-text-muted mt-2">
                                        Tip: Right-click an image online and "Copy Image Address" to use it here.
                                    </p>
                                </div>

                                <div className="flex gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setIsEditing(false)}
                                        className="flex-1 bg-white/5 hover:bg-white/10 text-white py-2.5 rounded-lg transition-colors font-medium"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 bg-primary hover:bg-red-700 text-white py-2.5 rounded-lg transition-colors font-medium shadow-lg shadow-primary/25"
                                    >
                                        Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default ProfilePage;
