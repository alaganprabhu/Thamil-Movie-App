import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Info, Star, Calendar, Bookmark, Flame } from 'lucide-react';
import { getImageUrl, formatRating, getYear } from '../utils/helpers';
import TrailerModal from './TrailerModal';

const HeroBanner = ({ movie, isFavorite, onToggleFavorite }) => {
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  if (!movie) return null;

  const { id, title, overview, backdrop_path, poster_path, vote_average, release_date, tagline } = movie;

  const backdropUrl = getImageUrl(backdrop_path || poster_path, 'w1280', true);
  const rating = formatRating(vote_average);
  const year = getYear(release_date);

  return (
    <div className="relative w-full h-[520px] sm:h-[600px] md:h-[650px] overflow-hidden rounded-3xl border border-slate-800/80 mb-12 shadow-2xl bg-slate-900 group">
      {/* High-res Backdrop Image */}
      <img
        src={backdropUrl}
        alt={title || 'Featured Movie'}
        className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
      />

      {/* Dark Multi-layer Vignette & Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d14] via-[#0a0d14]/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0d14] via-[#0a0d14]/80 to-transparent w-full md:w-3/4" />
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#0a0d14]/80 to-transparent" />

      {/* Hero Content Container */}
      <div className="absolute bottom-0 inset-x-0 p-6 sm:p-10 md:p-12 z-20 max-w-4xl flex flex-col justify-end">
        {/* Spotlight Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-600/90 text-white text-xs font-bold uppercase tracking-wider mb-4 w-fit shadow-glow">
          <Flame className="w-4 h-4 fill-white" />
          <span>Spotlight Movie</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white font-sans tracking-tight leading-tight mb-3 drop-shadow-md">
          {title}
        </h1>

        {/* Tagline if exists */}
        {tagline && (
          <p className="text-slate-300 italic text-sm sm:text-base mb-3 font-medium opacity-90">
            "{tagline}"
          </p>
        )}

        {/* Metadata Badges */}
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold mb-4 text-slate-300">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/20 border border-amber-500/30 text-amber-400">
            <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
            <span>{rating} / 10</span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>{year}</span>
          </div>
        </div>

        {/* Overview */}
        <p className="text-slate-300 text-sm sm:text-base line-clamp-2 sm:line-clamp-3 mb-6 max-w-2xl font-sans leading-relaxed drop-shadow">
          {overview}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {/* Details Page Button */}
          <Link
            to={`/movie/${id}`}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-500 hover:to-brand-600 text-white font-bold text-sm rounded-xl shadow-glow hover:shadow-glow-lg transition-all duration-300 transform active:scale-95"
          >
            <Info className="w-4 h-4" />
            <span>View Details</span>
          </Link>

          {/* Quick Trailer Button */}
          <button
            onClick={() => setIsTrailerOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-slate-900/80 hover:bg-slate-800 text-white font-bold text-sm rounded-xl border border-slate-700/80 backdrop-blur-md transition-all duration-300 transform active:scale-95 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current text-brand-500" />
            <span>Quick Trailer</span>
          </button>

          {/* Favorite Toggle Button */}
          <button
            onClick={() => onToggleFavorite && onToggleFavorite(movie)}
            aria-label="Add to Watchlist"
            className={`p-3 rounded-xl border backdrop-blur-md transition-all duration-300 ${
              isFavorite
                ? 'bg-brand-600 text-white border-brand-500 shadow-glow'
                : 'bg-slate-900/80 text-slate-300 border-slate-700/80 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Bookmark className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Trailer Modal Popup */}
      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        trailerKey={movie.videos?.results?.find(v => v.type === 'Trailer')?.key}
        title={`${title} - Trailer`}
      />
    </div>
  );
};

export default HeroBanner;
