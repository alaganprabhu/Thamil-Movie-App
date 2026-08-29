import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Flame, TrendingUp, Star, Calendar, ArrowRight } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import MovieGrid from '../components/MovieGrid';
import GenreFilter from '../components/GenreFilter';
import Pagination from '../components/Pagination';
import { fetchPopularMovies, fetchTrendingMovies, fetchTopRatedMovies, fetchUpcomingMovies } from '../services/api';

const HomePage = ({ isFavorite, onToggleFavorite }) => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);

  const [heroMovie, setHeroMovie] = useState(null);
  const [selectedGenreId, setSelectedGenreId] = useState(null);
  const [popularPage, setPopularPage] = useState(1);
  const [popularTotalPages, setPopularTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch trending, popular, top rated, upcoming simultaneously
      const [trendingRes, popularRes, topRatedRes, upcomingRes] = await Promise.all([
        fetchTrendingMovies(1),
        fetchPopularMovies(popularPage),
        fetchTopRatedMovies(1),
        fetchUpcomingMovies(1)
      ]);

      setTrendingMovies(trendingRes.results || []);
      setPopularMovies(popularRes.results || []);
      setPopularTotalPages(popularRes.totalPages || 1);
      setTopRatedMovies(topRatedRes.results || []);
      setUpcomingMovies(upcomingRes.results || []);

      // Select top trending movie for Hero Spotlight
      if (trendingRes.results && trendingRes.results.length > 0) {
        setHeroMovie(trendingRes.results[0]);
      } else if (popularRes.results && popularRes.results.length > 0) {
        setHeroMovie(popularRes.results[0]);
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to fetch movies from server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [popularPage]);

  // Filter movies if genre is selected
  const filterByGenre = (movieList) => {
    if (!selectedGenreId) return movieList;
    return movieList.filter((m) => m.genre_ids && m.genre_ids.includes(selectedGenreId));
  };

  const handleRetryUpcoming= async()=>{
    await fetchUpcomingMovies(1)
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Hero Spotlight Banner */}
      {!loading && heroMovie && (
        <HeroBanner
          movie={heroMovie}
          isFavorite={isFavorite ? isFavorite(heroMovie.id) : false}
          onToggleFavorite={onToggleFavorite}
        />
      )}

      {/* Genre Filter Bar */}
      <div className="mb-10">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-100">Filter by Genre</h3>
          {selectedGenreId && (
            <button
              onClick={() => setSelectedGenreId(null)}
              className="text-xs text-brand-400 hover:text-brand-300 font-semibold cursor-pointer"
            >
              Clear Filter
            </button>
          )}
        </div>
        <GenreFilter selectedGenreId={selectedGenreId} onSelectGenre={setSelectedGenreId} />
      </div>

      {/* Section 1: Popular Movies (Main Paginated Grid) */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-brand-500" />
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Popular Movies</h2>
          </div>
          <Link
            to="/category/popular"
            className="flex items-center gap-1 text-xs font-bold text-brand-500 hover:text-brand-400 uppercase tracking-wider group"
          >
            <span>Explore All</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <MovieGrid
          movies={filterByGenre(popularMovies)}
          loading={loading}
          error={error}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
          onRetry={loadData}
        />

        {!loading && !error && (
          <Pagination
            currentPage={popularPage}
            totalPages={popularTotalPages}
            onPageChange={setPopularPage}
          />
        )}
      </section>

      {/* Section 2: Trending Movies */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-amber-500 fill-amber-500/20" />
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Trending Today</h2>
          </div>
          <Link
            to="/category/trending"
            className="flex items-center gap-1 text-xs font-bold text-brand-500 hover:text-brand-400 uppercase tracking-wider group"
          >
            <span>See More</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <MovieGrid
          movies={filterByGenre(trendingMovies.slice(0, 10))}
          loading={loading}
          error={error}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
          onRetry={loadData}
        />
      </section>

      {/* Section 3: Top Rated Movies */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Star className="w-6 h-6 text-amber-400 fill-amber-400/20" />
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Top Rated Classics</h2>
          </div>
          <Link
            to="/category/top-rated"
            className="flex items-center gap-1 text-xs font-bold text-brand-500 hover:text-brand-400 uppercase tracking-wider group"
          >
            <span>See More</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <MovieGrid
          movies={filterByGenre(topRatedMovies.slice(0, 10))}
          loading={loading}
          error={error}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
          onRetry={loadData}
        />
      </section>

      {/* Section 4: Upcoming Releases */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-indigo-400" />
            <h2 className="text-2xl font-extrabold text-white tracking-tight">Upcoming Releases</h2>
            {/* <button onClick={handleRetryUpcoming}> RETRY</button> */}
          </div>
          <Link
            to="/category/upcoming"
            className="flex items-center gap-1 text-xs font-bold text-brand-500 hover:text-brand-400 uppercase tracking-wider group"
          >
            <span>See More</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <MovieGrid
          movies={filterByGenre(upcomingMovies.slice(0, 10))}
          loading={loading}
          error={error}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
          onRetry={loadData}
        />
      </section>
    </div>
  );
};

export default HomePage;
