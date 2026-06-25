// Mock Movie API
export const searchMovieByGenre = async (genre) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockMovies = {
        Action: [
          {
            imdbID: "tt0468569",
            Title: "The Dark Knight",
            Year: "2008",
            Poster:
              "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=300&h=450&fit=crop",
          },
          {
            imdbID: "tt1345836",
            Title: "The Dark Knight Rises",
            Year: "2012",
            Poster:
              "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=300&h=450&fit=crop",
          },
          {
            imdbID: "tt0816692",
            Title: "Interstellar",
            Year: "2014",
            Poster:
              "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=450&fit=crop",
          },
        ],
        Comedy: [
          {
            imdbID: "tt0110912",
            Title: "Pulp Fiction",
            Year: "1994",
            Poster:
              "https://images.unsplash.com/photo-1533613220915-609f21a91335?w=300&h=450&fit=crop",
          },
          {
            imdbID: "tt0141394",
            Title: "Fight Club",
            Year: "1999",
            Poster:
              "https://images.unsplash.com/photo-1505686567858-48a56b8b5f18?w=300&h=450&fit=crop",
          },
          {
            imdbID: "tt0109830",
            Title: "Forrest Gump",
            Year: "1994",
            Poster:
              "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop",
          },
        ],
        Drama: [
          {
            imdbID: "tt0111161",
            Title: "The Shawshank Redemption",
            Year: "1994",
            Poster:
              "https://images.unsplash.com/photo-1478720568477-152d9e3287c3?w=300&h=450&fit=crop",
          },
          {
            imdbID: "tt0068646",
            Title: "The Godfather",
            Year: "1972",
            Poster:
              "https://images.unsplash.com/photo-1489599849228-ed4dc59b2e84?w=300&h=450&fit=crop",
          },
        ],
        Fantasy: [
          {
            imdbID: "tt0111161",
            Title: "Harry Potter",
            Year: "2001",
            Poster:
              "https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=300&h=450&fit=crop",
          },
          {
            imdbID: "tt0120338",
            Title: "Titanic",
            Year: "1997",
            Poster:
              "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=300&h=450&fit=crop",
          },
        ],
      };

      resolve(mockMovies[genre] || []);
    }, 500);
  });
};

export const fetchMovieDetails = async (imdbID) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        imdbID: imdbID,
        Title: "The Dark Knight",
        Year: "2008",
        Rated: "PG-13",
        Runtime: "152 min",
        Genre: "Action, Crime, Drama",
        Director: "Christopher Nolan",
        Actors: "Christian Bale, Heath Ledger, Aaron Eckhart",
        Plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest tests of his ability to fight injustice.",
        imdbRating: "9.0",
        Poster:
          "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=300&h=450&fit=crop",
      });
    }, 500);
  });
};