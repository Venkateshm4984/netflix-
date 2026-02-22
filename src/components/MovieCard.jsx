const MovieCard = ({ movie, onClick }) => {
  const fallbackImage = 'https://via.placeholder.com/300x450/141414/ffffff?text=No+Poster';

  return (
    <div
      onClick={() => onClick(movie)}
      className="cursor-pointer transform transition-transform duration-300 hover:scale-105 group"
    >
      <div className="relative overflow-hidden rounded-lg bg-netflix-dark">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : fallbackImage}
          alt={movie.Title}
          className="w-full h-auto object-cover group-hover:opacity-80 transition-opacity"
          onError={(e) => {
            e.target.src = fallbackImage;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="text-white font-semibold text-sm md:text-base mb-1">
              {movie.Title}
            </h3>
            <p className="text-gray-300 text-xs">{movie.Year}</p>
          </div>
        </div>
      </div>
      <div className="mt-2 md:hidden">
        <h3 className="text-white font-semibold text-sm">{movie.Title}</h3>
        <p className="text-gray-400 text-xs">{movie.Year}</p>
      </div>
    </div>
  );
};

export default MovieCard;
