import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
    currentPage: number;
    onPageChange: (page: number) => void;
    hasNextPage?: boolean;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, onPageChange, hasNextPage = true }) => {
    return (
        <div className="flex justify-center items-center space-x-6 py-8">
            <button
                onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                <ChevronLeft className="w-5 h-5" />
                <span>Previous</span>
            </button>

            <span className="text-text-muted font-medium">Page {currentPage}</span>

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={!hasNextPage}
                className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                <span>Next</span>
                <ChevronRight className="w-5 h-5" />
            </button>
        </div>
    );
};

export default Pagination;
