import axios from 'axios';

// Use environment variable for API URL, fallback to localhost for development
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
});

export const getTrendingMovies = async () => {
    const response = await api.get('/movies/trending');
    return response.data;
};

export const searchContent = async (query: string, type?: string, page: number = 1, year?: string) => {
    const response = await api.get('/movies/search', {
        params: { query, type, page, year },
    });
    return response.data;
};

export const getMovieDetails = async (id: string) => {
    const response = await api.get(`/movies/movie/${id}`);
    return response.data;
};

export const getTVDetails = async (id: string) => {
    const response = await api.get(`/movies/tv/${id}`);
    return response.data;
};
