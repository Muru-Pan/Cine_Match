import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import HeroSlider from '../components/HeroSlider';
import { useQuery } from '@tanstack/react-query';
import { getTrendingMovies } from '../lib/api';
import { Calendar } from 'lucide-react';
import noPoster from '../assets/no-poster.png';

interface Movie {
    imdbID: string;
    Title: string;
    Poster: string;
    Year: string;
    Type: string;
}

const HomePage: React.FC = () => {
    const { data: trending, isLoading } = useQuery({
        queryKey: ['trendingMovies'],
        queryFn: getTrendingMovies,
    });

    return (
        <Layout>
            <div className="space-y-8">
                {/* Hero Slider with top 5 trending movies */}
                {!isLoading && trending?.Search && (
                    <HeroSlider movies={trending.Search.slice(0, 5)} />
                )}

                {isLoading && (
                    <div className="relative h-[500px] rounded-2xl overflow-hidden bg-surface animate-pulse" />
                )}

                <section>
                    <h2 className="text-2xl font-bold mb-4">Trending Now</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {isLoading ? (
                            [1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="aspect-[2/3] bg-surface rounded-xl animate-pulse" />
                            ))
                        ) : (
                            trending?.Search?.map((movie: Movie) => (
                                <Link key={movie.imdbID} to={`/movie/${movie.imdbID}`}>
                                    <div className="group relative bg-surface rounded-xl overflow-hidden transition-transform hover:scale-105 duration-300">
                                        <img
                                            src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}
                                            alt={movie.Title}
                                            className="aspect-[2/3] w-full object-cover"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                                            <h3 className="font-bold text-sm truncate">{movie.Title}</h3>
                                            <div className="flex items-center space-x-1 text-yellow-500 text-xs shadow-black drop-shadow-md">
                                                <Calendar className="w-3 h-3 text-text-muted" />
                                                <span className="text-white">{movie.Year}</span>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default HomePage;
