import React from "react";

const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex gap-6 p-6">
          {/* Poster */}
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="w-32 h-48 rounded object-cover"
          />

          {/* Details */}
          <div className="flex-1 text-white">
            <h2 className="text-2xl font-bold mb-2">{movie.Title}</h2>
            <p className="text-gray-400 mb-4">{movie.Year}</p>

            <div className="space-y-2 mb-4">
              <p>
                <span className="text-green-500 font-bold">Rating:</span>{" "}
                <span className="text-yellow-400">{movie.imdbRating}/10</span>
              </p>
              <p>
                <span className="text-green-500 font-bold">Runtime:</span>{" "}
                <span className="text-gray-300">{movie.Runtime}</span>
              </p>
              <p>
                <span className="text-green-500 font-bold">Genre:</span>{" "}
                <span className="text-gray-300">{movie.Genre}</span>
              </p>
              <p>
                <span className="text-green-500 font-bold">Director:</span>{" "}
                <span className="text-gray-300">{movie.Director}</span>
              </p>
              <p>
                <span className="text-green-500 font-bold">Cast:</span>{" "}
                <span className="text-gray-300">{movie.Actors}</span>
              </p>
            </div>

            <div>
              <p className="text-green-500 font-bold mb-2">Plot:</p>
              <p className="text-gray-300 text-sm leading-relaxed">
                {movie.Plot}
              </p>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;