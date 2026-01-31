import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WatchlistItem {
    imdbID: string;
    Title: string;
    Poster: string;
    Type: string;
    Year: string;
}

interface WatchlistState {
    items: WatchlistItem[];
    addItem: (item: WatchlistItem) => void;
    removeItem: (id: string) => void;
    isInWatchlist: (id: string) => boolean;
}

export const useWatchlistStore = create<WatchlistState>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (item) => {
                const { items } = get();
                if (!items.some((i) => i.imdbID === item.imdbID)) {
                    set({ items: [...items, item] });
                }
            },
            removeItem: (id) => {
                set({ items: get().items.filter((item) => item.imdbID !== id) });
            },
            isInWatchlist: (id) => {
                return get().items.some((item) => item.imdbID === id);
            },
        }),
        {
            name: 'watchlist-storage',
        }
    )
);
