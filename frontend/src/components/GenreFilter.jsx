import React from 'react';
import { GENRE_MAP } from '../utils/constants';

const GenreFilter = ({ selectedGenreId, onSelectGenre }) => {
  const genres = Object.entries(GENRE_MAP).map(([id, name]) => ({
    id: Number(id),
    name
  }));

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-3 pt-1 no-scrollbar my-4 scroll-smooth">
      {/* "All Genres" Pill */}
      <button
        onClick={() => onSelectGenre(null)}
        className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
          selectedGenreId === null
            ? 'bg-brand-600 text-white shadow-glow'
            : 'bg-dark-card text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
        }`}
      >
        All Genres
      </button>

      {/* Individual Genre Pills */}
      {genres.map((genre) => {
        const isActive = selectedGenreId === genre.id;
        return (
          <button
            key={genre.id}
            onClick={() => onSelectGenre(isActive ? null : genre.id)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-brand-600 text-white shadow-glow'
                : 'bg-dark-card text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
            }`}
          >
            {genre.name}
          </button>
        );
      })}
    </div>
  );
};

export default GenreFilter;
