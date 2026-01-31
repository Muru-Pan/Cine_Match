import axios from 'axios';

// For production deployment without backend
const OMDB_API_KEY = 'f6ff8bc2'; // You can replace this with your own key
const OMDB_BASE_URL = 'https://www.omdbapi.com';

const omdbApi = axios.create({
    baseURL: OMDB_BASE_URL,
    params: {
        apikey: OMDB_API_KEY,
    },
});

export const getTrendingMovies = async () => {
    // Fetch popular movies (using a search for "movie" as trending)
    const response = await omdbApi.get('', {
        params: {
            s: 'movie',
            type: 'movie',
            page: 1,
        },
    });
    return response.data;
};

export const searchContent = async (query: string, type?: string, page: number = 1, year?: string) => {
    const params: any = {
        s: query,
        page,
    };

    if (type) params.type = type;
    if (year) params.y = year;

    const response = await omdbApi.get('', { params });
    return response.data;
};

export const getMovieDetails = async (id: string) => {
    const response = await omdbApi.get('', {
        params: {
            i: id,
            plot: 'full',
        },
    });
    return response.data;
};

export const getTVDetails = async (id: string) => {
    const response = await omdbApi.get('', {
        params: {
            i: id,
            plot: 'full',
        },
    });
    return response.data;
};
