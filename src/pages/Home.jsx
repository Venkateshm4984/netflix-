import { useState, useEffect, useCallback } from 'react';
import { searchMovies } from '../services/api';
import Navbar from '../components/Navbar';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('Avengers');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMovies = useCallback(async (query = 'Avengers') => {
    if (!query.trim()) {
      setError('Please enter a search query');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await searchMovies(query);
      if (data.Response === 'True' && data.Search) {
        setMovies(data.Search);
      } else {
        setError(data.Error || 'No movies found');
        setMovies([]);
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies('Avengers');
  }, [fetchMovies]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      fetchMovies(searchQuery);
    }
  };

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="min-h-screen bg-netflix-dark">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleSearch}
      />

      <div className="pt-24 pb-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="text-white text-xl">Loading movies...</div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="text-red-500 text-xl text-center">
                {error}
              </div>
            </div>
          ) : movies.length > 0 ? (
            <>
              <h2 className="text-white text-2xl md:text-3xl font-bold mb-6">
                {searchQuery === 'Avengers' ? 'Popular Movies' : `Search Results for "${searchQuery}"`}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.imdbID}
                    movie={movie}
                    onClick={handleMovieClick}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="text-gray-400 text-xl">No movies found</div>
            </div>
          )}
        </div>
      </div>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default Home;
