import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Film, Trash2, ArrowRight } from 'lucide-react';
import MovieGrid from '../components/MovieGrid';
import ErrorState from '../components/ErrorState';

const FavoritesPage = ({ favorites = [], isFavorite, onToggleFavorite }) => {
  return (
    <div className="min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-brand-600/10 border border-brand-500/20 text-brand-500">
            <Bookmark className="w-8 h-8 fill-brand-600" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">My Watchlist</h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Your saved favorite movies ({favorites.length})
            </p>
          </div>
        </div>

        {favorites.length > 0 && (
          <Link
            to="/"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 text-xs font-semibold transition-colors"
          >
            <Film className="w-4 h-4 text-brand-500" />
            <span>Discover More</span>
          </Link>
        )}
      </div>

      {/* Grid or Empty Watchlist State */}
      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="p-5 rounded-full bg-dark-card border border-slate-800 text-slate-500 mb-4">
            <Bookmark className="w-12 h-12 stroke-[1.5]" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Your Watchlist is Empty</h3>
          <p className="text-slate-400 text-sm max-w-md mb-6 leading-relaxed">
            Save movies you want to watch later by clicking the bookmark icon on any movie poster.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm rounded-xl shadow-glow transition-all"
          >
            <span>Explore Popular Movies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <MovieGrid
          movies={favorites}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </div>
  );
};

export default FavoritesPage;
