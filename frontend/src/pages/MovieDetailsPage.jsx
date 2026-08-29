import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  Clock,
  Calendar,
  DollarSign,
  Play,
  Bookmark,
  Building2,
  Users,
  Film
} from 'lucide-react';
import { fetchMovieDetails } from '../services/api';
import {
  getImageUrl,
  formatRating,
  formatDate,
  formatRuntime,
  formatCurrency
} from '../utils/helpers';
import MovieGrid from '../components/MovieGrid';
import TrailerModal from '../components/TrailerModal';
import ErrorState from '../components/ErrorState';

const MovieDetailsPage = ({ isFavorite, onToggleFavorite }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const loadMovieDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchMovieDetails(id);
      if (res.success && res.movie) {
        setMovie(res.movie);
      } else {
        throw new Error('Movie not found');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to load movie details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovieDetails();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-28 pb-16 px-4 max-w-7xl mx-auto animate-pulse">
        <div className="h-[400px] bg-slate-800/60 rounded-3xl mb-8 animate-shimmer" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="h-96 bg-slate-800/60 rounded-2xl animate-shimmer" />
          <div className="md:col-span-2 space-y-4">
            <div className="h-10 bg-slate-800/80 rounded w-2/3 animate-shimmer" />
            <div className="h-6 bg-slate-800/60 rounded w-1/3 animate-shimmer" />
            <div className="h-32 bg-slate-800/50 rounded animate-shimmer" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen pt-32 px-4">
        <ErrorState
          title="Movie Details Unavailable"
          message={error || 'Unable to find details for this movie.'}
          onRetry={loadMovieDetails}
        />
      </div>
    );
  }

  const {
    title,
    tagline,
    overview,
    backdrop_path,
    poster_path,
    vote_average,
    vote_count,
    release_date,
    runtime,
    genres = [],
    budget,
    revenue,
    production_companies = [],
    credits = {},
    similar = {},
    recommendations = {},
    videos = {}
  } = movie;

  const backdropUrl = getImageUrl(backdrop_path || poster_path, 'w1280', true);
  const posterUrl = getImageUrl(poster_path, 'w500');
  const rating = formatRating(vote_average);
  const favoriteState = isFavorite ? isFavorite(movie.id) : false;

  // Find trailer video key
  const trailerVideo = videos.results?.find(
    (v) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser')
  );

  // Cast members (up to 8)
  const castList = credits.cast?.slice(0, 8) || [];

  // Similar movies
  const similarMoviesList = similar.results?.length ? similar.results : (recommendations.results || []);

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Top Hero Backdrop Area */}
      <div className="relative w-full h-[450px] sm:h-[550px] overflow-hidden bg-slate-950">
        <img
          src={backdropUrl}
          alt={title}
          className="w-full h-full object-cover object-center filter blur-[2px] opacity-40 scale-105"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d14] via-[#0a0d14]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0d14] via-transparent to-[#0a0d14]" />

        {/* Back Button floating on backdrop */}
        <div className="absolute top-6 left-4 sm:left-8 z-20">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 hover:bg-black/80 text-slate-200 text-xs font-semibold backdrop-blur-md border border-white/10 transition-all duration-200 cursor-pointer shadow-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
        </div>
      </div>

      {/* Main Content Layout Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-64 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Column: Poster Card */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="relative w-64 sm:w-72 lg:w-full aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-slate-700/80 bg-slate-900 group">
              <img
                src={posterUrl}
                alt={title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-amber-400 font-bold text-sm shadow-md">
                <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                <span>{rating}</span>
              </div>
            </div>

            {/* Bookmark & Trailer Quick Actions */}
            <div className="w-64 sm:w-72 lg:w-full mt-4 flex flex-col gap-3">
              <button
                onClick={() => onToggleFavorite && onToggleFavorite(movie)}
                className={`w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold text-sm transition-all duration-300 shadow-md ${
                  favoriteState
                    ? 'bg-brand-600 hover:bg-brand-700 text-white shadow-glow'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${favoriteState ? 'fill-current' : ''}`} />
                <span>{favoriteState ? 'In Watchlist' : 'Add to Watchlist'}</span>
              </button>

              {trailerVideo && (
                <button
                  onClick={() => setIsTrailerOpen(true)}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-glow transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Watch Trailer</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Detailed Info */}
          <div className="lg:col-span-3 space-y-8">
            <div>
              {/* Title & Release */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight font-sans mb-2">
                {title}
              </h1>

              {tagline && (
                <p className="text-brand-400 italic text-base sm:text-lg mb-4 font-medium">
                  "{tagline}"
                </p>
              )}

              {/* Genre Pills */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {genres.map((g) => (
                  <span
                    key={g.id}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-950/80 text-brand-300 border border-brand-800/60 shadow-sm"
                  >
                    {g.name}
                  </span>
                ))}
              </div>

              {/* Key Quick Specs Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-dark-card/80 border border-slate-800/80 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Star className="w-5 h-5 fill-amber-400 stroke-amber-400" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400 font-semibold uppercase">Rating</p>
                    <p className="text-sm font-bold text-white">{rating} / 10 ({vote_count || 0})</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400 font-semibold uppercase">Runtime</p>
                    <p className="text-sm font-bold text-white">{formatRuntime(runtime)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400 font-semibold uppercase">Release Date</p>
                    <p className="text-sm font-bold text-white">{formatDate(release_date)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400 font-semibold uppercase">Budget</p>
                    <p className="text-sm font-bold text-white">{formatCurrency(budget)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Overview */}
            <div className="bg-dark-card/50 p-6 rounded-2xl border border-slate-800/60">
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <Film className="w-5 h-5 text-brand-500" />
                <span>Overview</span>
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {overview || 'No description available for this movie.'}
              </p>
            </div>

            {/* Cast & Crew Section */}
            {castList.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-brand-500" />
                  <span>Top Cast</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {castList.map((actor) => (
                    <div
                      key={actor.id}
                      className="p-3 bg-dark-card rounded-xl border border-slate-800/80 flex items-center gap-3 hover:border-slate-700 transition-colors"
                    >
                      <img
                        src={getImageUrl(actor.profile_path, 'w185')}
                        alt={actor.name}
                        className="w-12 h-12 rounded-full object-cover bg-slate-800 flex-shrink-0"
                      />
                      <div className="overflow-hidden">
                        <p className="text-xs font-bold text-slate-100 truncate" title={actor.name}>
                          {actor.name}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate" title={actor.character}>
                          {actor.character}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Production Companies */}
            {production_companies.length > 0 && (
              <div className="pt-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  <span>Production Companies</span>
                </h4>
                <div className="flex flex-wrap gap-4 items-center">
                  {production_companies.map((comp) => (
                    <span
                      key={comp.id}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300"
                    >
                      {comp.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Similar Movies Section */}
        {similarMoviesList.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-extrabold text-white mb-6 tracking-tight">
              You Might Also Like
            </h2>
            <MovieGrid
              movies={similarMoviesList.slice(0, 5)}
              isFavorite={isFavorite}
              onToggleFavorite={onToggleFavorite}
            />
          </section>
        )}
      </div>

      {/* Trailer Modal */}
      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        trailerKey={trailerVideo?.key}
        title={`${title} - Official Trailer`}
      />
    </div>
  );
};

export default MovieDetailsPage;
