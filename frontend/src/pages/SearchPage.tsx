import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import Layout from '../components/Layout';
import Pagination from '../components/Pagination';
import { searchContent } from '../lib/api';
import { Calendar } from 'lucide-react';
import noPoster from '../assets/no-poster.png';

interface SearchResult {
    imdbID: string;
    Title: string;
    Type: string;
    Poster: string;
    Year: string;
}

const SearchPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('query') || '';
    const [page, setPage] = useState(1);

    // Reset page when query changes
    useEffect(() => {
        setPage(1);
    }, [query]);

    const { data: results, isLoading } = useQuery({
        queryKey: ['search', query, page],
        queryFn: () => searchContent(query, undefined, page),
        enabled: !!query,
        placeholderData: (previousData) => previousData,
    });

    return (
        <Layout>
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">
                    Search Results for "{query}"
                </h1>

                {isLoading ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
                            <div key={i} className="aspect-[2/3] bg-surface rounded-xl animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {results?.Search?.map((item: SearchResult) => (
                                <Link key={item.imdbID} to={`/${item.Type === 'series' ? 'tv' : 'movie'}/${item.imdbID}`}>
                                    <div className="group relative bg-surface rounded-xl overflow-hidden transition-transform hover:scale-105 duration-300">
                                        <img
                                            src={item.Poster !== 'N/A' ? item.Poster : noPoster}
                                            alt={item.Title}
                                            className="aspect-[2/3] w-full object-cover"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                                            <h3 className="font-bold text-sm truncate">{item.Title}</h3>
                                            <div className="flex items-center justify-between text-xs mt-1">
                                                <span className="capitalize text-text-muted">{item.Type}</span>
                                                <div className="flex items-center space-x-1 text-text-muted">
                                                    <Calendar className="w-3 h-3" />
                                                    <span>{item.Year}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                            {(!results?.Search || results?.Search?.length === 0) && (
                                <p className="text-text-muted col-span-full text-center py-12">No results found.</p>
                            )}
                        </div>

                        {results?.Search?.length > 0 && (
                            <Pagination
                                currentPage={page}
                                onPageChange={(p) => setPage(p)}
                                hasNextPage={results?.Search?.length === 10}
                            />
                        )}
                    </>
                )}
            </div>
        </Layout>
    );
};

export default SearchPage;
