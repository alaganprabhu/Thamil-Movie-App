import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Fetch Popular Movies
 */
export const fetchPopularMovies = async (page = 1) => {
  try {
    const response = await apiClient.get('/movies/popular', { params: { page } });
    return response.data;
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    throw new Error(error.response?.data?.message || 'Failed to load popular movies');
  }
};

/**
 * Fetch Trending Movies
 */
export const fetchTrendingMovies = async (page = 1, timeWindow = 'day') => {
  try {
    const response = await apiClient.get('/movies/trending', { params: { page, timeWindow } });
    return response.data;
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    throw new Error(error.response?.data?.message || 'Failed to load trending movies');
  }
};

/**
 * Fetch Top Rated Movies
 */
export const fetchTopRatedMovies = async (page = 1) => {
  try {
    const response = await apiClient.get('/movies/top-rated', { params: { page } });
    return response.data;
  } catch (error) {
    console.error('Error fetching top rated movies:', error);
    throw new Error(error.response?.data?.message || 'Failed to load top rated movies');
  }
};

/**
 * Fetch Upcoming Movies
 */
export const fetchUpcomingMovies = async (page = 1) => {
  try {
    const response = await apiClient.get('/movies/upcoming', { params: { page } });
    return response.data;
  } catch (error) {
    console.error('Error fetching upcoming movies:', error);
    throw new Error(error.response?.data?.message || 'Failed to load upcoming movies');
  }
};

/**
 * Search Movies by Query
 */
export const searchMovies = async (query, page = 1) => {
  try {
    const response = await apiClient.get('/movies/search', { params: { query, page } });
    return response.data;
  } catch (error) {
    console.error('Error searching movies:', error);
    throw new Error(error.response?.data?.message || 'Failed to search movies');
  }
};

/**
 * Fetch Single Movie Details
 */
export const fetchMovieDetails = async (id) => {
  try {
    const response = await apiClient.get(`/movies/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching movie details for ID ${id}:`, error);
    throw new Error(error.response?.data?.message || 'Failed to load movie details');
  }
};

/**
 * Fetch Movie Genres
 */
export const fetchGenres = async () => {
  try {
    const response = await apiClient.get('/movies/genres');
    return response.data;
  } catch (error) {
    console.error('Error fetching movie genres:', error);
    return { genres: [] };
  }
};
