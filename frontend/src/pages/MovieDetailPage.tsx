import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Layout from '../components/Layout';
import { getMovieDetails } from '../lib/api';
import { useWatchlistStore } from '../store/watchlist.store';
import { Star, Clock, Calendar, Plus, Check } from 'lucide-react';
import noPoster from '../assets/no-poster.png';

interface MovieDetail {
    imdbID: string;
    Title: string;
    Plot: string;
    Poster: string;
    imdbRating: string;
    imdbVotes: string;
    Released: string;
    Runtime: string;
    Genre: string;
    Director: string;
    Actors: string;
    Language: string;
    Awards: string;
}

const MovieDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { addItem, removeItem, isInWatchlist } = useWatchlistStore();

    const { data: movie, isLoading } = useQuery({
        queryKey: ['movie', id],
        queryFn: () => getMovieDetails(id as string),
        enabled: !!id,
    });

    const inWatchlist = movie ? isInWatchlist(movie.imdbID) : false;

    const handleWatchlistToggle = () => {
        if (!movie) return;

        if (inWatchlist) {
            removeItem(movie.imdbID);
        } else {
            addItem({
                imdbID: movie.imdbID,
                Title: movie.Title,
                Poster: movie.Poster,
                Type: 'movie',
                Year: movie.Released?.split(' ')[2] || 'N/A',
            });
        }
    };

    if (isLoading) {
        return (
            <Layout>
                <div className="animate-pulse space-y-8">
                    <div className="h-[400px] bg-surface rounded-2xl" />
                    <div className="h-48 bg-surface rounded-2xl" />
                </div>
            </Layout>
        );
    }

    if (!movie || movie.Response === 'False') {
        return (
            <Layout>
                <div className="text-center py-12">Movie not found</div>
            </Layout>
        );
    }

    const genres = movie.Genre ? movie.Genre.split(', ') : [];

    return (
        <Layout>
            <div className="space-y-8">
                {/* Hero Section */}
                <section className="relative rounded-2xl overflow-hidden bg-surface">
                    <div className="absolute inset-0">
                        <img
                            src={movie.Poster !== 'N/A' ? movie.Poster : noPoster}
                            alt={movie.Title}
                            className="w-full h-full object-cover opacity-20 blur-sm scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-transparent" />
                    </div>

                    <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row gap-8">
                        <img
                            src={movie.Poster !== 'N/A' ? movie.Poster : noPoster}
                            alt={movie.Title}
                            className="w-64 rounded-lg shadow-2xl mx-auto md:mx-0 object-cover"
                        />

                        <div className="flex-1 space-y-4">
                            <div>
                                <h1 className="text-4xl font-bold">{movie.Title}</h1>
                                <p className="text-sm text-text-muted mt-2">Directed by {movie.Director}</p>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 text-sm">
                                <div className="flex items-center space-x-1 text-yellow-500">
                                    <Star className="w-4 h-4 fill-current" />
                                    <span className="font-bold text-lg">{movie.imdbRating}</span>
                                    <span className="text-text-muted">({movie.imdbVotes} votes)</span>
                                </div>
                                <div className="flex items-center space-x-1 text-text-muted">
                                    <Clock className="w-4 h-4" />
                                    <span>{movie.Runtime}</span>
                                </div>
                                <div className="flex items-center space-x-1 text-text-muted">
                                    <Calendar className="w-4 h-4" />
                                    <span>{movie.Released}</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {genres.map((genre: string, idx: number) => (
                                    <span key={idx} className="px-3 py-1 bg-white/10 rounded-full text-xs hover:bg-white/20 transition-colors cursor-pointer">
                                        {genre}
                                    </span>
                                ))}
                            </div>

                            <div className="pt-4">
                                <h3 className="text-xl font-semibold mb-2">Overview</h3>
                                <p className="text-text-muted leading-relaxed">{movie.Plot}</p>
                            </div>

                            <div className="pt-2">
                                <h3 className="text-md font-semibold mb-1 text-text-muted">Cast</h3>
                                <p className="text-white">{movie.Actors}</p>
                            </div>

                            <div className="pt-2">
                                <h3 className="text-md font-semibold mb-1 text-text-muted">Awards</h3>
                                <p className="text-white text-sm">{movie.Awards}</p>
                            </div>

                            <div className="pt-6 flex gap-4">
                                <button
                                    onClick={handleWatchlistToggle}
                                    className={`${inWatchlist
                                            ? 'bg-green-600 hover:bg-green-700'
                                            : 'bg-primary hover:bg-red-700'
                                        } text-white px-6 py-2.5 rounded-full font-semibold transition-colors flex items-center gap-2`}
                                >
                                    {inWatchlist ? (
                                        <>
                                            <Check className="w-5 h-5" />
                                            In Watchlist
                                        </>
                                    ) : (
                                        <>
                                            <Plus className="w-5 h-5" />
                                            Add to Watchlist
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default MovieDetailPage;
