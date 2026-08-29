import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Flame, TrendingUp, Star, Calendar } from 'lucide-react';
import { fetchPopularMovies, fetchTrendingMovies, fetchTopRatedMovies, fetchUpcomingMovies } from '../services/api';
import MovieGrid from '../components/MovieGrid';
import GenreFilter from '../components/GenreFilter';
import Pagination from '../components/Pagination';

const categoryMeta = {
  trending: {
    title: 'Trending Movies',
    subtitle: 'The hottest movies everyone is watching right now',
    icon: Flame,
    iconColor: 'text-amber-500',
    fetchFn: fetchTrendingMovies
  },
  popular: {
    title: 'Popular Movies',
    subtitle: 'Current most popular films across the globe',
    icon: TrendingUp,
    iconColor: 'text-brand-500',
    fetchFn: fetchPopularMovies
  },
  'top-rated': {
    title: 'Top Rated Movies',
    subtitle: 'Highest rated movies of all time based on audience reviews',
    icon: Star,
    iconColor: 'text-amber-400',
    fetchFn: fetchTopRatedMovies
  },
  upcoming: {
    title: 'Upcoming Releases',
    subtitle: 'Anticipated upcoming blockbusters coming soon to theaters',
    icon: Calendar,
    iconColor: 'text-indigo-400',
    fetchFn: fetchUpcomingMovies
  }
};

const CategoryPage = ({ isFavorite, onToggleFavorite }) => {
  const { category = 'popular' } = useParams();
  const meta = categoryMeta[category] || categoryMeta.popular;
  const Icon = meta.icon;

  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedGenreId, setSelectedGenreId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadCategoryData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await meta.fetchFn(page);
      setMovies(res.results || []);
      setTotalPages(res.totalPages || 1);
    } catch (err) {
      console.error(err);
      setError(err.message || `Failed to load ${meta.title}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
    setSelectedGenreId(null);
  }, [category]);

  useEffect(() => {
    loadCategoryData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [category, page]);

  // Filter movies if genre selected
  const filteredMovies = selectedGenreId
    ? movies.filter((m) => m.genre_ids && m.genre_ids.includes(selectedGenreId))
    : movies;

  return (
    <div className="min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Category Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-2xl bg-dark-card border border-slate-800 ${meta.iconColor}`}>
            <Icon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">{meta.title}</h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">{meta.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Genre Filter */}
      <div className="mb-8">
        <GenreFilter selectedGenreId={selectedGenreId} onSelectGenre={setSelectedGenreId} />
      </div>

      {/* Movies Grid */}
      <MovieGrid
        movies={filteredMovies}
        loading={loading}
        error={error}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
        onRetry={loadCategoryData}
      />

      {/* Pagination */}
      {!loading && !error && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </div>
  );
};

export default CategoryPage;
