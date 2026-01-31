import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
    joinedAt?: string;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    signup: (email: string, password: string, name: string) => Promise<void>;
    logout: () => void;
    updateUser: (updates: Partial<User>) => void;
}

// Mock delay to simulate API call
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,

            login: async (email, password) => {
                await delay(1000); // Simulate network request

                // Mock validation (accept any email/password for now)
                if (email && password) {
                    set({
                        user: {
                            id: '1',
                            email,
                            name: email.split('@')[0], // Generate name from email
                            joinedAt: new Date().toLocaleDateString(),
                        },
                        isAuthenticated: true,
                    });
                } else {
                    throw new Error('Invalid credentials');
                }
            },

            signup: async (email, password, name) => {
                await delay(1000); // Simulate network request

                if (email && password && name) {
                    set({
                        user: {
                            id: '1',
                            email,
                            name,
                            joinedAt: new Date().toLocaleDateString(),
                        },
                        isAuthenticated: true,
                    });
                } else {
                    throw new Error('Invalid data');
                }
            },

            logout: () => {
                set({ user: null, isAuthenticated: false });
            },

            updateUser: (updates) => {
                set((state) => ({
                    user: state.user ? { ...state.user, ...updates } : null,
                }));
            },
        }),
        {
            name: 'auth-storage', // unique name
        }
    )
);
