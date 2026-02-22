import { useEffect, useState } from 'react';
import { getMovieDetails } from '../services/api';

const MovieModal = ({ movie, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!movie?.imdbID) return;
      
      setLoading(true);
      setError(null);
      try {
        const data = await getMovieDetails(movie.imdbID);
        if (data.Response === 'True') {
          setDetails(data);
        } else {
          setError('Movie details not found');
        }
      } catch (err) {
        setError('Failed to load movie details');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [movie]);

  const fallbackImage = 'https://via.placeholder.com/400x600/141414/ffffff?text=No+Poster';

  if (!movie) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-netflix-dark rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {loading ? (
          <div className="flex items-center justify-center p-12">
            <div className="text-white text-xl">Loading...</div>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center p-12">
            <div className="text-red-500 text-xl">{error}</div>
          </div>
        ) : details ? (
          <div className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Poster */}
              <div className="flex-shrink-0">
                <img
                  src={details.Poster !== 'N/A' ? details.Poster : fallbackImage}
                  alt={details.Title}
                  className="w-full md:w-64 rounded-lg"
                  onError={(e) => {
                    e.target.src = fallbackImage;
                  }}
                />
              </div>

              {/* Details */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      {details.Title}
                    </h2>
                    <div className="flex items-center gap-4 text-gray-400 mb-4">
                      <span>{details.Year}</span>
                      {details.Rated && <span>• {details.Rated}</span>}
                      {details.Runtime && <span>• {details.Runtime}</span>}
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="text-white hover:text-gray-400 text-2xl font-bold"
                  >
                    ×
                  </button>
                </div>

                {/* Rating */}
                {details.imdbRating && details.imdbRating !== 'N/A' && (
                  <div className="mb-4">
                    <span className="bg-yellow-500 text-black px-3 py-1 rounded-md font-semibold">
                      IMDB: {details.imdbRating}
                    </span>
                  </div>
                )}

                {/* Genre */}
                {details.Genre && details.Genre !== 'N/A' && (
                  <div className="mb-4">
                    <p className="text-gray-400 text-sm mb-1">Genre</p>
                    <p className="text-white">{details.Genre}</p>
                  </div>
                )}

                {/* Director */}
                {details.Director && details.Director !== 'N/A' && (
                  <div className="mb-4">
                    <p className="text-gray-400 text-sm mb-1">Director</p>
                    <p className="text-white">{details.Director}</p>
                  </div>
                )}

                {/* Plot */}
                {details.Plot && details.Plot !== 'N/A' && (
                  <div className="mb-4">
                    <p className="text-gray-400 text-sm mb-1">Plot</p>
                    <p className="text-white leading-relaxed">{details.Plot}</p>
                  </div>
                )}

                {/* Actors */}
                {details.Actors && details.Actors !== 'N/A' && (
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Cast</p>
                    <p className="text-white">{details.Actors}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default MovieModal;
