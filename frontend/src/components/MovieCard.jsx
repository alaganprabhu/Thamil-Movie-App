import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Bookmark, Play, Calendar } from 'lucide-react';
import { getImageUrl, formatRating, getYear } from '../utils/helpers';
import { GENRE_MAP } from '../utils/constants';

const MovieCard = ({ movie, isFavorite, onToggleFavorite }) => {
  if (!movie) return null;

  const { id, title, poster_path, vote_average, release_date, genre_ids } = movie;
  const posterUrl = getImageUrl(poster_path, 'w500');
  const rating = formatRating(vote_average);
  const year = getYear(release_date);

  // First genre name if available
  const primaryGenre = genre_ids && genre_ids.length > 0 ? GENRE_MAP[genre_ids[0]] : null;

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(movie);
    }
  };

  return (
    <div className="group relative bg-dark-card rounded-xl overflow-hidden border border-slate-800/80 hover:border-brand-600/50 shadow-lg hover:shadow-card-hover transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full">
      {/* Poster Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-slate-900">
        <img
          src={posterUrl}
          alt={title || 'Movie Poster'}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Backdrop Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-black/30 opacity-70 group-hover:opacity-90 transition-opacity duration-300" />

        {/* Favorite/Bookmark Button */}
        <button
          onClick={handleFavoriteClick}
          aria-label="Add to Watchlist"
          className={`absolute top-3 right-3 z-10 p-2.5 rounded-full backdrop-blur-md transition-all duration-300 shadow-md ${
            isFavorite
              ? 'bg-brand-600 text-white shadow-brand-600/50 scale-110'
              : 'bg-black/50 text-slate-300 hover:text-white hover:bg-brand-600/80 hover:scale-110'
          }`}
        >
          <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        {/* Rating Badge */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-semibold text-amber-400 shadow-md">
          <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
          <span>{rating}</span>
        </div>

        {/* Play Overlay Button on Hover */}
        <Link
          to={`/movie/${id}`}
          className="absolute inset-0 z-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]"
        >
          <div className="w-12 h-12 rounded-full bg-brand-600 text-white flex items-center justify-center shadow-glow transform scale-75 group-hover:scale-100 transition-transform duration-300">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </div>
        </Link>

        {/* Primary Genre Tag */}
        {primaryGenre && (
          <span className="absolute bottom-3 left-3 z-10 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-brand-600/80 text-white backdrop-blur-sm shadow">
            {primaryGenre}
          </span>
        )}
      </div>

      {/* Content Details */}
      <div className="p-4 flex flex-col flex-grow justify-between bg-dark-card">
        <Link to={`/movie/${id}`}>
          <h3 className="font-bold text-slate-100 text-base line-clamp-1 group-hover:text-brand-500 transition-colors duration-200" title={title}>
            {title}
          </h3>
        </Link>

        <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/60 text-xs text-slate-400">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span>{year}</span>
          </div>

          <span className="text-[11px] font-medium text-slate-400 group-hover:text-slate-200">
            Details &rarr;
          </span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
