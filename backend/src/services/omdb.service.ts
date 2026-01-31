import axios from 'axios';
import NodeCache from 'node-cache';

const omdbClient = axios.create({
    baseURL: 'http://www.omdbapi.com/',
    timeout: 5000,
});

const cache = new NodeCache({ stdTTL: 3600 }); // Cache for 1 hour

export const getTrendingMovies = async () => {
    // OMDb doesn't have a trending endpoint. We'll simulate it by searching for a popular term/year.
    const cacheKey = 'trending_movies_omdb';
    if (cache.has(cacheKey)) {
        return cache.get(cacheKey);
    }

    try {
        // Searching for 'movie' in the previous year to get recent stuff
        const currentYear = new Date().getFullYear() - 1;
        const response = await omdbClient.get('', {
            params: {
                apikey: process.env.OMDB_API_KEY,
                s: 'movie',
                y: currentYear,
                type: 'movie'
            }
        });

        if (response.data.Response === 'True') {
            cache.set(cacheKey, response.data);
            return response.data;
        } else {
            console.error('OMDb Error in trending:', response.data.Error);
            return { Search: [] };
        }
    } catch (error: any) {
        console.error('Error fetching trending movies:', error.message);
        return { Search: [] };
    }
};

export const searchContent = async (query: string, type?: string, page: number = 1, year?: string) => {
    try {
        const response = await omdbClient.get('', {
            params: {
                apikey: process.env.OMDB_API_KEY,
                s: query,
                type: type,
                page: page,
                y: year,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error searching content:', error);
        throw error;
    }
};

export const getMovieDetails = async (id: string) => {
    try {
        const response = await omdbClient.get('', {
            params: {
                apikey: process.env.OMDB_API_KEY,
                i: id,
                plot: 'full'
            },
        });
        return response.data;
    } catch (error) {
        console.error(`Error fetching movie details for id ${id}:`, error);
        throw error;
    }
};

// OMDb treats TV shows similarly, just type='series' or just by ID
export const getTVDetails = async (id: string) => {
    return getMovieDetails(id);
};
