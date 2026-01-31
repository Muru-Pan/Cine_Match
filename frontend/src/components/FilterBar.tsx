import React from 'react';
import { Search, Filter, ArrowUpDown } from 'lucide-react';

interface FilterBarProps {
    year: string;
    onYearChange: (year: string) => void;
    sortBy: string;
    onSortChange: (sort: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ year, onYearChange, sortBy, onSortChange }) => {
    return (
        <div className="flex flex-col md:flex-row gap-4 mb-6 bg-surface p-4 rounded-xl items-center">

            <div className="flex items-center space-x-2 w-full md:w-auto">
                <Filter className="w-5 h-5 text-primary" />
                <span className="font-semibold text-white">Filter:</span>
            </div>

            <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Year Filter */}
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Year (e.g., 2023)"
                        value={year}
                        onChange={(e) => {
                            // Allow only numbers
                            if (/^\d*$/.test(e.target.value)) {
                                onYearChange(e.target.value);
                            }
                        }}
                        maxLength={4}
                        className="w-full bg-background text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary placeholder-text-muted border border-white/10"
                    />
                </div>

                {/* Sort Filter */}
                <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none">
                        <ArrowUpDown className="w-4 h-4" />
                    </div>
                    <select
                        value={sortBy}
                        onChange={(e) => onSortChange(e.target.value)}
                        className="w-full bg-background text-white px-4 py-2 pl-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary border border-white/10 appearance-none cursor-pointer"
                    >
                        <option value="relevance">Relevance</option>
                        <option value="year-desc">Year (Newest First)</option>
                        <option value="year-asc">Year (Oldest First)</option>
                        <option value="title-asc">Title (A-Z)</option>
                        <option value="title-desc">Title (Z-A)</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default FilterBar;
