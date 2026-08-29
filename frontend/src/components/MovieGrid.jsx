import React from 'react';
import MovieCard from './MovieCard';
import { SkeletonGrid } from './SkeletonCard';
import ErrorState from './ErrorState';

const MovieGrid = ({
  movies = [],
  loading = false,
  error = null,
  isFavorite,
  onToggleFavorite,
  onRetry,
  emptyTitle = 'No movies found',
  emptyMessage = 'Try searching with a different keyword or explore popular categories.'
}) => {
  if (loading) {
    return <SkeletonGrid count={10} />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={onRetry} />;
  }

  if (!movies || movies.length === 0) {
    return <ErrorState title={emptyTitle} message={emptyMessage} type="empty" onRetry={onRetry} />;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 sm:gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavorite={isFavorite ? isFavorite(movie.id) : false}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};

export default MovieGrid;
