// const axios = require('axios');
// const tmdbConfig = require('../config/tmdb.config');

// // Fallback high-quality cinematic movie data (used if TMDB key is missing, invalid, or rate-limited)
// const MOCK_MOVIES = [
//   {
//     id: 550,
//     title: "Fight Club",
//     original_title: "Fight Club",
//     overview: "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground 'fight clubs' forming in every town, until an eccentric gets in the way.",
//     poster_path: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
//     backdrop_path: "/hZkgoQY85WwylBdOi4VjFugmYoC.jpg",
//     vote_average: 8.4,
//     vote_count: 28500,
//     release_date: "1999-10-15",
//     genre_ids: [18, 53],
//     popularity: 98.5
//   },
//   {
//     id: 157336,
//     title: "Interstellar",
//     original_title: "Interstellar",
//     overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
//     poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
//     backdrop_path: "/xJHokMbljvjADYdit5fKSuVQwio.jpg",
//     vote_average: 8.4,
//     vote_count: 34200,
//     release_date: "2014-11-05",
//     genre_ids: [12, 18, 878],
//     popularity: 145.2
//   },
//   {
//     id: 27205,
//     title: "Inception",
//     original_title: "Inception",
//     overview: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: 'inception'.",
//     poster_path: "/oYuLEW9WAFB1BPH2oUoBNGlM0VJ.jpg",
//     backdrop_path: "/8ZTVqvK8K8Oi5fBzUZnaA4fUtq.jpg",
//     vote_average: 8.4,
//     vote_count: 35800,
//     release_date: "2010-07-15",
//     genre_ids: [28, 12, 878],
//     popularity: 120.8
//   },
//   {
//     id: 155,
//     title: "The Dark Knight",
//     original_title: "The Dark Knight",
//     overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets.",
//     poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
//     backdrop_path: "/dqK9Hag1054yghRQSqAwh5WrcF5.jpg",
//     vote_average: 8.5,
//     vote_count: 32000,
//     release_date: "2008-07-16",
//     genre_ids: [18, 28, 80, 53],
//     popularity: 130.4
//   },
//   {
//     id: 299536,
//     title: "Avengers: Infinity War",
//     original_title: "Avengers: Infinity War",
//     overview: "As the Avengers and their allies have continued to protect the world from threats too large for any one hero to handle, a new danger has emerged from the cosmic shadows: Thanos.",
//     poster_path: "/7WsyChLLEtutIezOjStqF13hKG9.jpg",
//     backdrop_path: "/mG23vUZmG7fGslR3h93h3mN1C3k.jpg",
//     vote_average: 8.3,
//     vote_count: 28900,
//     release_date: "2018-04-25",
//     genre_ids: [28, 12, 878],
//     popularity: 110.1
//   },
//   {
//     id: 414906,
//     title: "The Batman",
//     original_title: "The Batman",
//     overview: "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.",
//     poster_path: "/74xTEgt7R36Fpooo50r9T25onhq.jpg",
//     backdrop_path: "/tq8R6xM68kY0n28B9e1E7Rj0N2o.jpg",
//     vote_average: 7.7,
//     vote_count: 9800,
//     release_date: "2022-03-01",
//     genre_ids: [80, 9648, 53],
//     popularity: 88.3
//   },
//   {
//     id: 671,
//     title: "Harry Potter and the Philosopher's Stone",
//     original_title: "Harry Potter and the Philosopher's Stone",
//     overview: "Harry Potter has lived under the stairs at his aunt and uncle's house his whole life. But on his 11th birthday, he learns he's a powerful wizard with a place waiting for him at Hogwarts.",
//     poster_path: "/wuMc08IPKEatf9rnMNXvFFxqYyW.jpg",
//     backdrop_path: "/hziih14OpB6Z8jGg679g1v1G59x.jpg",
//     vote_average: 7.9,
//     vote_count: 26000,
//     release_date: "2001-11-16",
//     genre_ids: [12, 14],
//     popularity: 95.4
//   },
//   {
//     id: 438631,
//     title: "Dune",
//     original_title: "Dune",
//     overview: "Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe to ensure the future of his family and his people.",
//     poster_path: "/d5NXSklXo0qyIYkgV94OiMBVmw2.jpg",
//     backdrop_path: "/eeJ2A1Wo6v4hFGD2Vw959j06w55.jpg",
//     vote_average: 7.8,
//     vote_count: 11500,
//     release_date: "2021-09-15",
//     genre_ids: [878, 12],
//     popularity: 105.6
//   },
//   {
//     id: 693134,
//     title: "Dune: Part Two",
//     original_title: "Dune: Part Two",
//     overview: "Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on a path of revenge against the conspirators who destroyed his family.",
//     poster_path: "/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
//     backdrop_path: "/xOMo8BRK7PfcJv9JCnx7s52SuTx.jpg",
//     vote_average: 8.2,
//     vote_count: 5400,
//     release_date: "2024-02-27",
//     genre_ids: [878, 12],
//     popularity: 175.8
//   },
//   {
//     id: 872585,
//     title: "Oppenheimer",
//     original_title: "Oppenheimer",
//     overview: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
//     poster_path: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
//     backdrop_path: "/fm6KqX-D01p0089p9189x7.jpg",
//     vote_average: 8.1,
//     vote_count: 8200,
//     release_date: "2023-07-19",
//     genre_ids: [18, 36],
//     popularity: 140.2
//   }
// ];

// class MovieService {
//   constructor() {
//     this.client = axios.create({
//       baseURL: tmdbConfig.baseUrl,
//       timeout: 8000,
//       headers: { 'Content-Type': 'application/json' }
//     });
//   }

//   getApiKey() {
//     console.log(tmdbConfig.apiKey,'api_key', )
//     console.log(process.env.TMDB_API_KEY,'process.env.TMDB_API_KEY', )
//     return tmdbConfig.apiKey || process.env.TMDB_API_KEY;
//   }

//   // Fetch Popular Movies with fallback support
//   async getPopular(page = 1) {
//     const apiKey = this.getApiKey();
//       console.log(apiKey,'APIIII')
//     try {
//       const apiKey = this.getApiKey();
//       console.log(apiKey,'APIIII-----')
//       const response = await this.client.get('/movie/popular', {
//         params: { api_key: apiKey, page }
//       });
//       console.log(response.data,'respppppppp')
//       return response.data;
//     } catch (error) {
//       console.warn(`[TMDB API Notice] Using rich movie dataset fallback: ${error.message}`);
//       return {
//         page,
//         total_pages: 5,
//         total_results: MOCK_MOVIES.length,
//         results: MOCK_MOVIES
//       };
//     }
//   }

//   // Fetch Trending Movies
//   async getTrending(timeWindow = 'day', page = 1) {
//     const apiKey = this.getApiKey();
//       console.log(apiKey,'TRENDIN')
//     try {
//       const apiKey = this.getApiKey();
//       console.log(apiKey,'TRENDIN___in')
//       const response = await this.client.get(`/trending/movie/${timeWindow}`, {
//         params: { api_key: apiKey, page }
//       });
//       console.log(response,'respo__TRENDIN')
//       return response.data;
//     } catch (error) {
//       console.warn(`[TMDB API Notice] Using trending fallback: ${error.message}`);
//       const trendingSorted = [...MOCK_MOVIES].sort((a, b) => b.popularity - a.popularity);
//       return {
//         page,
//         total_pages: 5,
//         total_results: trendingSorted.length,
//         results: trendingSorted
//       };
//     }
//   }

//   // Fetch Top Rated Movies
//   async getTopRated(page = 1) {
//     try {
//       const apiKey = this.getApiKey();
//       const response = await this.client.get('/movie/top_rated', {
//         params: { api_key: apiKey, page }
//       });
//       return response.data;
//     } catch (error) {
//       console.warn(`[TMDB API Notice] Using top-rated fallback: ${error.message}`);
//       const topSorted = [...MOCK_MOVIES].sort((a, b) => b.vote_average - a.vote_average);
//       return {
//         page,
//         total_pages: 5,
//         total_results: topSorted.length,
//         results: topSorted
//       };
//     }
//   }

//   // Fetch Upcoming Movies
//   async getUpcoming(page = 1) {
//     try {
//       const apiKey = this.getApiKey();
//       const response = await this.client.get('/movie/upcoming', {
//         params: { api_key: apiKey, page }
//       });
//       return response.data;
//     } catch (error) {
//       console.warn(`[TMDB API Notice] Using upcoming fallback: ${error.message}`);
//       return {
//         page,
//         total_pages: 5,
//         total_results: MOCK_MOVIES.length,
//         results: MOCK_MOVIES.slice().reverse()
//       };
//     }
//   }

//   // Search Movies by Query string
//   async searchMovies(query, page = 1) {
//     try {
//       const apiKey = this.getApiKey();
//       const response = await this.client.get('/search/movie', {
//         params: { api_key: apiKey, query, page, include_adult: false }
//       });
//       return response.data;
//     } catch (error) {
//       console.warn(`[TMDB API Notice] Using search fallback for "${query}": ${error.message}`);
//       const filtered = MOCK_MOVIES.filter(m =>
//         m.title.toLowerCase().includes(query.toLowerCase()) ||
//         m.overview.toLowerCase().includes(query.toLowerCase())
//       );
//       return {
//         page,
//         total_pages: 1,
//         total_results: filtered.length,
//         results: filtered.length > 0 ? filtered : MOCK_MOVIES.slice(0, 4)
//       };
//     }
//   }

//   // Get Single Movie Details
//   async getMovieDetails(id) {
//     try {
//       const apiKey = this.getApiKey();
//       const response = await this.client.get(`/movie/${id}`, {
//         params: {
//           api_key: apiKey,
//           append_to_response: 'videos,credits,similar,recommendations'
//         }
//       });
//       return response.data;
//     } catch (error) {
//       console.warn(`[TMDB API Notice] Using movie details fallback for ID ${id}: ${error.message}`);
//       const found = MOCK_MOVIES.find(m => m.id === Number(id)) || MOCK_MOVIES[0];
//       return {
//         ...found,
//         tagline: "Experience cinema like never before.",
//         runtime: 148,
//         budget: 165000000,
//         revenue: 836800000,
//         genres: [
//           { id: 18, name: "Drama" },
//           { id: 878, name: "Sci-Fi" },
//           { id: 12, name: "Adventure" }
//         ],
//         production_companies: [
//           { id: 923, name: "Legendary Pictures" },
//           { id: 9996, name: "Syncopy" },
//           { id: 174, name: "Warner Bros. Pictures" }
//         ],
//         credits: {
//           cast: [
//             { id: 101, name: "Matthew McConaughey", character: "Joseph Cooper", profile_path: "/eA2JLn9p2YyJ9kGkU8M0w4G4m.jpg" },
//             { id: 102, name: "Anne Hathaway", character: "Dr. Amelia Brand", profile_path: "/tLluLn62v96oF34j.jpg" },
//             { id: 103, name: "Jessica Chastain", character: "Murphy Cooper", profile_path: "/pG5Nf5g4Z.jpg" },
//             { id: 104, name: "Michael Caine", character: "Professor John Brand", profile_path: "/j4K4.jpg" }
//           ]
//         },
//         videos: {
//           results: [
//             { key: "zSWdZVtXT7E", site: "YouTube", type: "Trailer" }
//           ]
//         },
//         similar: {
//           results: MOCK_MOVIES.filter(m => m.id !== found.id)
//         }
//       };
//     }
//   }

//   // Get Movie Genres List
//   async getGenres() {
//     try {
//       const apiKey = this.getApiKey();
//       const response = await this.client.get('/genre/movie/list', {
//         params: { api_key: apiKey }
//       });
//       return response.data;
//     } catch (error) {
//       return {
//         genres: [
//           { id: 28, name: "Action" },
//           { id: 12, name: "Adventure" },
//           { id: 16, name: "Animation" },
//           { id: 35, name: "Comedy" },
//           { id: 80, name: "Crime" },
//           { id: 18, name: "Drama" },
//           { id: 14, name: "Fantasy" },
//           { id: 27, name: "Horror" },
//           { id: 9648, name: "Mystery" },
//           { id: 878, name: "Sci-Fi" },
//           { id: 53, name: "Thriller" }
//         ]
//       };
//     }
//   }
// }

// module.exports = new MovieService();



const axios = require('axios');
const tmdbConfig = require('../config/tmdb.config');

// Fallback movie data (used when TMDB key is missing/invalid or the API fails)
const MOCK_MOVIES = [
  { id: 550, title: "Fight Club", overview: "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy.", poster_path: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg", vote_average: 8.4, release_date: "1999-10-15", genre_ids: [18, 53], popularity: 98.5 },
  { id: 157336, title: "Interstellar", overview: "A group of explorers use a newly discovered wormhole to surpass the limitations on human space travel.", poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg", vote_average: 8.4, release_date: "2014-11-05", genre_ids: [12, 18, 878], popularity: 145.2 },
  { id: 27205, title: "Inception", overview: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into a target's subconscious.", poster_path: "/oYuLEW9WAFB1BPH2oUoBNGlM0VJ.jpg", vote_average: 8.4, release_date: "2010-07-15", genre_ids: [28, 12, 878], popularity: 120.8 },
  { id: 155, title: "The Dark Knight", overview: "Batman raises the stakes in his war on crime with the help of Lt. Jim Gordon and District Attorney Harvey Dent.", poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg", vote_average: 8.5, release_date: "2008-07-16", genre_ids: [18, 28, 80, 53], popularity: 130.4 },
  { id: 299536, title: "Avengers: Infinity War", overview: "The Avengers must stop Thanos before he acquires all six Infinity Stones.", poster_path: "/7WsyChLLEtutIezOjStqF13hKG9.jpg", vote_average: 8.3, release_date: "2018-04-25", genre_ids: [28, 12, 878], popularity: 110.1 },
  { id: 414906, title: "The Batman", overview: "Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer.", poster_path: "/74xTEgt7R36Fpooo50r9T25onhq.jpg", vote_average: 7.7, release_date: "2022-03-01", genre_ids: [80, 9648, 53], popularity: 88.3 },
  { id: 671, title: "Harry Potter and the Philosopher's Stone", overview: "On his 11th birthday, Harry learns he's a powerful wizard with a place waiting for him at Hogwarts.", poster_path: "/wuMc08IPKEatf9rnMNXvFFxqYyW.jpg", vote_average: 7.9, release_date: "2001-11-16", genre_ids: [12, 14], popularity: 95.4 },
  { id: 438631, title: "Dune", overview: "Paul Atreides must travel to the most dangerous planet in the universe to ensure the future of his family and people.", poster_path: "/d5NXSklXo0qyIYkgV94OiMBVmw2.jpg", vote_average: 7.8, release_date: "2021-09-15", genre_ids: [878, 12], popularity: 105.6 },
  { id: 693134, title: "Dune: Part Two", overview: "Paul Atreides unites with Chani and the Fremen on a path of revenge against those who destroyed his family.", poster_path: "/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg", vote_average: 8.2, release_date: "2024-02-27", genre_ids: [878, 12], popularity: 175.8 },
  { id: 872585, title: "Oppenheimer", overview: "The story of J. Robert Oppenheimer's role in developing the atomic bomb during World War II.", poster_path: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg", vote_average: 8.1, release_date: "2023-07-19", genre_ids: [18, 36], popularity: 140.2 }
];

const GENRES_FALLBACK = [
  { id: 28, name: "Action" }, { id: 12, name: "Adventure" }, { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" }, { id: 80, name: "Crime" }, { id: 18, name: "Drama" },
  { id: 14, name: "Fantasy" }, { id: 27, name: "Horror" }, { id: 9648, name: "Mystery" },
  { id: 878, name: "Sci-Fi" }, { id: 53, name: "Thriller" }
];

// One axios instance shared by every request
const client = axios.create({
  baseURL: tmdbConfig.baseUrl,
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' }
});

// Small helper so we don't repeat this everywhere
function getApiKey() {
  return tmdbConfig.apiKey || process.env.TMDB_API_KEY;
}

// Wraps a "fake TMDB response" shape so fallbacks look like real API responses
function buildFallback(movies, page) {
  return {
    page,
    total_pages: 5,
    total_results: movies.length,
    results: movies
  };
}

async function getPopular(page = 1) {
  try {
    const response = await client.get('/movie/popular', {
      params: { api_key: getApiKey(), page }
    });
    return response.data;
  } catch (error) {
    console.warn(`[TMDB] Popular movies fallback: ${error.message}`);
    return buildFallback(MOCK_MOVIES, page);
  }
}

async function getTrending(timeWindow = 'day', page = 1) {
  try {
    const response = await client.get(`/trending/movie/${timeWindow}`, {
      params: { api_key: getApiKey(), page }
    });
    return response.data;
  } catch (error) {
    console.warn(`[TMDB] Trending movies fallback: ${error.message}`);
    const sorted = [...MOCK_MOVIES].sort((a, b) => b.popularity - a.popularity);
    return buildFallback(sorted, page);
  }
}

async function getTopRated(page = 1) {
  try {
    const response = await client.get('/movie/top_rated', {
      params: { api_key: getApiKey(), page }
    });
    return response.data;
  } catch (error) {
    console.warn(`[TMDB] Top rated movies fallback: ${error.message}`);
    const sorted = [...MOCK_MOVIES].sort((a, b) => b.vote_average - a.vote_average);
    return buildFallback(sorted, page);
  }
}

async function getUpcoming(page = 1) {
  try {
    const response = await client.get('/movie/upcoming', {
      params: { api_key: getApiKey(), page }
    });
    return response.data;
  } catch (error) {
    console.warn(`[TMDB] Upcoming movies fallback: ${error.message}`);
    return buildFallback([...MOCK_MOVIES].reverse(), page);
  }
}

async function searchMovies(query, page = 1) {
  try {
    const response = await client.get('/search/movie', {
      params: { api_key: getApiKey(), query, page, include_adult: false }
    });
    return response.data;
  } catch (error) {
    console.warn(`[TMDB] Search fallback for "${query}": ${error.message}`);
    const q = query.toLowerCase();
    const matches = MOCK_MOVIES.filter(
      m => m.title.toLowerCase().includes(q) || m.overview.toLowerCase().includes(q)
    );
    return buildFallback(matches.length > 0 ? matches : MOCK_MOVIES.slice(0, 4), page);
  }
}

async function getMovieDetails(id) {
  try {
    const response = await client.get(`/movie/${id}`, {
      params: {
        api_key: getApiKey(),
        append_to_response: 'videos,credits,similar,recommendations'
      }
    });
    return response.data;
  } catch (error) {
    console.warn(`[TMDB] Movie details fallback for ID ${id}: ${error.message}`);
    const movie = MOCK_MOVIES.find(m => m.id === Number(id)) || MOCK_MOVIES[0];
    return {
      ...movie,
      tagline: "Experience cinema like never before.",
      runtime: 148,
      genres: [{ id: 18, name: "Drama" }, { id: 878, name: "Sci-Fi" }, { id: 12, name: "Adventure" }],
      credits: {
        cast: [
          { id: 101, name: "Matthew McConaughey", character: "Joseph Cooper" },
          { id: 102, name: "Anne Hathaway", character: "Dr. Amelia Brand" }
        ]
      },
      videos: { results: [{ key: "zSWdZVtXT7E", site: "YouTube", type: "Trailer" }] },
      similar: { results: MOCK_MOVIES.filter(m => m.id !== movie.id) }
    };
  }
}

async function getGenres() {
  try {
    const response = await client.get('/genre/movie/list', {
      params: { api_key: getApiKey() }
    });
    return response.data;
  } catch (error) {
    console.warn(`[TMDB] Genres fallback: ${error.message}`);
    return { genres: GENRES_FALLBACK };
  }
}

module.exports = {
  getPopular,
  getTrending,
  getTopRated,
  getUpcoming,
  searchMovies,
  getMovieDetails,
  getGenres
};
























