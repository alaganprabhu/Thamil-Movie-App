// TMDB Image Base URLs
export const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/';
export const POSTER_SIZE = 'w500';
export const BACKDROP_SIZE = 'w1280';
export const AVATAR_SIZE = 'w185';

// Fallback images if poster/backdrop is null from TMDB
export const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=500&auto=format&fit=crop';
export const FALLBACK_BACKDROP = 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=1280&auto=format&fit=crop';

// TMDB Genre Map for instant lookup when full genre object isn't attached
export const GENRE_MAP = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western'
};

export const CATEGORIES = [
  { id: 'popular', label: 'Popular', endpoint: '/movies/popular' },
  { id: 'trending', label: 'Trending', endpoint: '/movies/trending' },
  { id: 'top-rated', label: 'Top Rated', endpoint: '/movies/top-rated' },
  { id: 'upcoming', label: 'Upcoming', endpoint: '/movies/upcoming' }
];
