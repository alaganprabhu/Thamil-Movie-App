import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MovieDetailsPage from './pages/MovieDetailsPage';
import SearchResultsPage from './pages/SearchResultsPage';
import CategoryPage from './pages/CategoryPage';
import FavoritesPage from './pages/FavoritesPage';
import { useFavorites } from './hooks/useFavorites';

function App() {
  const { favorites, toggleFavorite, isFavorite, favoritesCount } = useFavorites();

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-[#0a0d14] text-slate-100 font-sans selection:bg-brand-600 selection:text-white">
        {/* Navigation Bar */}
        <Navbar favoritesCount={favoritesCount} />

        {/* Page Content Routes */}
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={<HomePage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
            />
            <Route
              path="/movie/:id"
              element={<MovieDetailsPage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
            />
            <Route
              path="/search"
              element={<SearchResultsPage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
            />
            <Route
              path="/category/:category"
              element={<CategoryPage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
            />
            <Route
              path="/watchlist"
              element={<FavoritesPage favorites={favorites} isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
