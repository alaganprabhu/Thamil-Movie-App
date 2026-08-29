import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Film } from 'lucide-react';
import { searchMovies } from '../services/api';
import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import Pagination from '../components/Pagination';

const SearchResultsPage = ({ isFavorite, onToggleFavorite }) => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query') || '';

  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const executeSearch = async () => {
    if (!query.trim()) {
      setMovies([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await searchMovies(query, page);
      setMovies(res.results || []);
      setTotalPages(res.totalPages || 1);
      setTotalResults(res.totalResults || 0);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to perform search');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    executeSearch();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [query, page]);

  return (
    <div className="min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header Search Banner */}
      <div className="flex flex-col items-center text-center mb-10">
        <div className="p-3 rounded-full bg-brand-600/10 border border-brand-500/20 text-brand-500 mb-3">
          <Search className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight mb-3">
          Search Results
        </h1>
        <p className="text-slate-400 text-sm max-w-lg mb-6">
          {query ? (
            <>
              Showing results for <span className="text-brand-400 font-bold">"{query}"</span>
            </>
          ) : (
            'Enter a movie title to search'
          )}
        </p>

        <SearchBar initialQuery={query} className="max-w-xl" />
      </div>

      {/* Results Header Info */}
      {!loading && !error && query && (
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <p className="text-xs font-semibold text-slate-400">
            Found <span className="text-slate-100 font-bold">{totalResults}</span> movies
          </p>
        </div>
      )}

      {/* Grid Results */}
      <MovieGrid
        movies={movies}
        loading={loading}
        error={error}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
        onRetry={executeSearch}
        emptyTitle={`No movies found for "${query}"`}
        emptyMessage="Check your spelling or try searching for another popular movie title."
      />

      {/* Pagination */}
      {!loading && !error && movies.length > 0 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
};

export default SearchResultsPage;
