const movieService = require('../services/movie.service');

// Controller methods for movie endpoints
const getPopular = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const data = await movieService.getPopular(page);
    res.status(200).json({
      success: true,
      page: data.page,
      totalPages: data.total_pages,
      totalResults: data.total_results,
      results: data.results
    });
  } catch (error) {
    next(error);
  }
};

const getTrending = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const timeWindow = req.query.timeWindow || 'day';
    const data = await movieService.getTrending(timeWindow, page);
    res.status(200).json({
      success: true,
      page: data.page,
      totalPages: data.total_pages,
      totalResults: data.total_results,
      results: data.results
    });
  } catch (error) {
    next(error);
  }
};

const getTopRated = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const data = await movieService.getTopRated(page);
    res.status(200).json({
      success: true,
      page: data.page,
      totalPages: data.total_pages,
      totalResults: data.total_results,
      results: data.results
    });
  } catch (error) {
    next(error);
  }
};

const getUpcoming = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const data = await movieService.getUpcoming(page);
    res.status(200).json({
      success: true,
      page: data.page,
      totalPages: data.total_pages,
      totalResults: data.total_results,
      results: data.results
    });
  } catch (error) {
    next(error);
  }
};

const searchMovies = async (req, res, next) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Search query parameter is required'
      });
    }

    const page = parseInt(req.query.page, 10) || 1;
    const data = await movieService.searchMovies(query, page);
    res.status(200).json({
      success: true,
      page: data.page,
      totalPages: data.total_pages,
      totalResults: data.total_results,
      results: data.results
    });
  } catch (error) {
    next(error);
  }
};

const getMovieDetails = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Movie ID is required'
      });
    }

    const movie = await movieService.getMovieDetails(id);
    res.status(200).json({
      success: true,
      movie
    });
  } catch (error) {
    next(error);
  }
};

const getGenres = async (req, res, next) => {
  try {
    const data = await movieService.getGenres();
    res.status(200).json({
      success: true,
      genres: data.genres
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPopular,
  getTrending,
  getTopRated,
  getUpcoming,
  searchMovies,
  getMovieDetails,
  getGenres
};
