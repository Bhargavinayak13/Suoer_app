import React from "react";

const MovieCard = ({ movie, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="cursor-pointer transform transition-transform hover:scale-105"
    >
      <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-green-500/50">
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="w-full h-80 object-cover"
        />
        <div className="p-4 bg-gray-900">
          <h3 className="text-white font-bold line-clamp-2">{movie.Title}</h3>
          <p className="text-gray-400 text-sm">{movie.Year}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;