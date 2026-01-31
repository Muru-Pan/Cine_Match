import axios from 'axios';

const api = axios.create({
    baseURL: '/api', // Proxy in vite.config.ts handles this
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
