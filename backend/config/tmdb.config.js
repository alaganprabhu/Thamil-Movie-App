const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  apiKey: process.env.TMDB_API_KEY || '',
  baseUrl: process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3',
  imageBaseUrl: process.env.TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p',
  posterSizes: {
    small: 'w185',
    medium: 'w342',
    large: 'w500',
    original: 'original'
  },
  backdropSizes: {
    small: 'w300',
    medium: 'w780',
    large: 'w1280',
    original: 'original'
  }
};
