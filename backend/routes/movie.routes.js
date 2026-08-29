const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movie.controller');

// @route   GET /api/movies/popular
// @desc    Get list of popular movies
router.get('/popular', movieController.getPopular);

// @route   GET /api/movies/trending
// @desc    Get list of trending movies
router.get('/trending', movieController.getTrending);

// @route   GET /api/movies/top-rated
// @desc    Get top rated movies
router.get('/top-rated', movieController.getTopRated);

// @route   GET /api/movies/upcoming
// @desc    Get upcoming movies
router.get('/upcoming', movieController.getUpcoming);

// @route   GET /api/movies/search
// @desc    Search movies by query parameter
router.get('/search', movieController.searchMovies);

// @route   GET /api/movies/genres
// @desc    Get movie genre list
router.get('/genres', movieController.getGenres);

// @route   GET /api/movies/:id
// @desc    Get detailed information for a single movie
router.get('/:id', movieController.getMovieDetails);

module.exports = router;
