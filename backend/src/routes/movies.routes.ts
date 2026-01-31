import { Router } from 'express';
import { getTrendingMovies, searchContent, getMovieDetails, getTVDetails } from '../services/omdb.service';

const router = Router();

router.get('/trending', async (req, res) => {
    try {
        const data = await getTrendingMovies();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch trending movies' });
    }
});

router.get('/search', async (req, res) => {
    const { query, type, page, year } = req.query;
    if (!query) {
        return res.status(400).json({ error: 'Query parameter is required' });
    }

    try {
        const pageNum = page ? parseInt(page as string) : 1;
        const data = await searchContent(query as string, type as string, pageNum, year as string);
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to search content' });
    }
});

router.get('/movie/:id', async (req, res) => {
    try {
        const data = await getMovieDetails(req.params.id);
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch movie details' });
    }
});

router.get('/tv/:id', async (req, res) => {
    try {
        const data = await getTVDetails(req.params.id);
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch TV details' });
    }
});

export default router;
