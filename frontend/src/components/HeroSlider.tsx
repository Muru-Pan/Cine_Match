import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import noPoster from '../assets/no-poster.png';

interface Movie {
    imdbID: string;
    Title: string;
    Poster: string;
    Year: string;
    Type: string;
}

interface HeroSliderProps {
    movies: Movie[];
}

const HeroSlider: React.FC<HeroSliderProps> = ({ movies }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-slide effect
    useEffect(() => {
        if (!movies || movies.length === 0) return;

        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % movies.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [movies]);

    const goToNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % movies.length);
    };

    const goToPrevious = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + movies.length) % movies.length);
    };

    if (!movies || movies.length === 0) return null;

    return (
        <div className="relative h-[500px] rounded-2xl overflow-hidden bg-surface group">
            {/* Slides */}
            {movies.map((movie, index) => (
                <div
                    key={movie.imdbID}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                        }`}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-black/50 to-transparent z-10" />
                    <img
                        src={movie.Poster !== 'N/A' ? movie.Poster : noPoster}
                        alt={movie.Title}
                        className="absolute inset-0 w-full h-full object-cover blur-sm scale-105"
                    />

                    <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-20">
                        <div className="max-w-2xl">
                            <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg text-white">
                                {movie.Title}
                            </h1>
                            <div className="flex items-center space-x-2 text-yellow-500 mb-6 drop-shadow-md">
                                <Calendar className="w-4 h-4" />
                                <span className="text-lg font-medium text-white">{movie.Year}</span>
                                <span className="text-white/80 uppercase text-xs px-2 py-0.5 border border-white/30 rounded ml-2">
                                    {movie.Type}
                                </span>
                            </div>
                            <Link
                                to={`/movie/${movie.imdbID}`}
                                className="inline-block bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-red-700 transition-colors shadow-lg hover:shadow-primary/50"
                            >
                                Watch Now
                            </Link>
                        </div>
                    </div>
                </div>
            ))}

            {/* Navigation Buttons */}
            <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm"
                aria-label="Previous Slide"
            >
                <ChevronLeft className="w-8 h-8" />
            </button>
            <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm"
                aria-label="Next Slide"
            >
                <ChevronRight className="w-8 h-8" />
            </button>

            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
                {movies.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-primary w-6' : 'bg-white/50 hover:bg-white'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

export default HeroSlider;
