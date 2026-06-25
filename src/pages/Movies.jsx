// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useStore } from "../store/useStore";
// import MovieCard from "../components/MovieCard";
// import MovieModal from "../components/MovieModal";

// const Movies = () => {
//   const navigate = useNavigate();
//   const user = useStore((state) => state.user);
//   const categories = useStore((state) => state.categories);
//   const [selectedMovie, setSelectedMovie] = useState(null);

//   // Mock movie database by category
//   const moviesByCategory = {
//     Action: [
//       {
//         imdbID: "tt0468569",
//         Title: "The Dark Knight",
//         Year: "2008",
//         Poster:
//           "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=300&h=450&fit=crop",
//         imdbRating: "9.0",
//         Runtime: "152 min",
//         Genre: "Action, Crime, Drama",
//         Director: "Christopher Nolan",
//         Actors: "Christian Bale, Heath Ledger, Aaron Eckhart",
//         Plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest tests of his ability to fight injustice.",
//       },
//       {
//         imdbID: "tt1345836",
//         Title: "The Dark Knight Rises",
//         Year: "2012",
//         Poster:
//           "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=300&h=450&fit=crop",
//         imdbRating: "8.4",
//         Runtime: "164 min",
//         Genre: "Action, Crime, Drama",
//         Director: "Christopher Nolan",
//         Actors: "Christian Bale, Michael Caine, Gary Oldman",
//         Plot: "Eight years after the Joker's reign of terror, Batman is forced out of exile.",
//       },
//       {
//         imdbID: "tt0816692",
//         Title: "Interstellar",
//         Year: "2014",
//         Poster:
//           "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=450&fit=crop",
//         imdbRating: "8.6",
//         Runtime: "169 min",
//         Genre: "Adventure, Drama, Sci-Fi",
//         Director: "Christopher Nolan",
//         Actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
//         Plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
//       },
//     ],
//     Comedy: [
//       {
//         imdbID: "tt0110912",
//         Title: "Pulp Fiction",
//         Year: "1994",
//         Poster:
//           "https://images.unsplash.com/photo-1533613220915-609f21a91335?w=300&h=450&fit=crop",
//         imdbRating: "8.9",
//         Runtime: "154 min",
//         Genre: "Crime, Drama",
//         Director: "Quentin Tarantino",
//         Actors: "John Travolta, Samuel L. Jackson, Uma Thurman",
//         Plot: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
//       },
//       {
//         imdbID: "tt0141394",
//         Title: "Fight Club",
//         Year: "1999",
//         Poster:
//           "https://images.unsplash.com/photo-1505686567858-48a56b8b5f18?w=300&h=450&fit=crop",
//         imdbRating: "8.8",
//         Runtime: "139 min",
//         Genre: "Drama",
//         Director: "David Fincher",
//         Actors: "Brad Pitt, Edward Norton, Helena Bonham Carter",
//         Plot: "An insomniac office worker meets a devil-may-care soap maker and forms an underground fight club.",
//       },
//       {
//         imdbID: "tt0109830",
//         Title: "Forrest Gump",
//         Year: "1994",
//         Poster:
//           "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop",
//         imdbRating: "8.8",
//         Runtime: "142 min",
//         Genre: "Drama, Romance",
//         Director: "Robert Zemeckis",
//         Actors: "Tom Hanks, Gary Sinise, Sally Field",
//         Plot: "The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man with an IQ of 75.",
//       },
//     ],
//     Drama: [
//       {
//         imdbID: "tt0111161",
//         Title: "The Shawshank Redemption",
//         Year: "1994",
//         Poster:
//           "https://images.unsplash.com/photo-1478720568477-152d9e3287c3?w=300&h=450&fit=crop",
//         imdbRating: "9.3",
//         Runtime: "142 min",
//         Genre: "Drama",
//         Director: "Frank Darabont",
//         Actors: "Tim Robbins, Morgan Freeman",
//         Plot: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
//       },
//       {
//         imdbID: "tt0068646",
//         Title: "The Godfather",
//         Year: "1972",
//         Poster:
//           "https://images.unsplash.com/photo-1489599849228-ed4dc59b2e84?w=300&h=450&fit=crop",
//         imdbRating: "9.2",
//         Runtime: "175 min",
//         Genre: "Crime, Drama",
//         Director: "Francis Ford Coppola",
//         Actors: "Marlon Brando, Al Pacino, James Caan",
//         Plot: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant youngest son.",
//       },
//     ],
//     Fantasy: [
//       {
//         imdbID: "tt0241527",
//         Title: "Harry Potter and the Sorcerer's Stone",
//         Year: "2001",
//         Poster:
//           "https://images.unsplash.com/photo-1575505586569-646b2ca898fc?w=300&h=450&fit=crop",
//         imdbRating: "7.6",
//         Runtime: "152 min",
//         Genre: "Adventure, Family, Fantasy",
//         Director: "Chris Columbus",
//         Actors: "Daniel Radcliffe, Rupert Grint, Emma Watson",
//         Plot: "A young wizard learns he is special when his magical powers are awakened.",
//       },
//       {
//         imdbID: "tt0120338",
//         Title: "Titanic",
//         Year: "1997",
//         Poster: "https://images.unsplash.com/photo-1478720568477-152d9e3287c3?w=300&h=450&fit=crop",
//         imdbRating: "7.8",
//         Runtime: "194 min",
//         Genre: "Drama, Romance",
//         Director: "James Cameron",
//         Actors: "Leonardo DiCaprio, Kate Winslet",
//         Plot: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.",
//       },
//     ],
//     Music: [
//       {
//         imdbID: "tt1006145",
//         Title: "High School Musical",
//         Year: "2006",
//         Poster:
//           "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=450&fit=crop",
//         imdbRating: "6.7",
//         Runtime: "98 min",
//         Genre: "Comedy, Family, Musical",
//         Director: "Kenny Ortega",
//         Actors: "Zac Efron, Vanessa Hudgens",
//         Plot: "Two high school students from different social cliques meet and fall in love while auditioning for the school musical.",
//       },
//     ],
//     Sports: [
//       {
//         imdbID: "tt0361748",
//         Title: "Rocky Balboa",
//         Year: "2006",
//         Poster:
//           "https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=300&h=450&fit=crop",
//         imdbRating: "7.5",
//         Runtime: "102 min",
//         Genre: "Drama, Sport",
//         Director: "Sylvester Stallone",
//         Actors: "Sylvester Stallone, Antonio Tarver",
//         Plot: "Rocky comes out of retirement and fights an up-and-coming boxer.",
//       },
//     ],
//     Thriller: [
//       {
//         imdbID: "tt0816692",
//         Title: "Inception",
//         Year: "2010",
//         Poster:
//           "https://images.unsplash.com/photo-1593642532400-2682a8a6b207?w=300&h=450&fit=crop",
//         imdbRating: "8.8",
//         Runtime: "148 min",
//         Genre: "Action, Sci-Fi, Thriller",
//         Director: "Christopher Nolan",
//         Actors: "Leonardo DiCaprio, Marion Cotillard, Ellen Page",
//         Plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.",
//       },
//     ],
//     Romance: [
//       {
//         imdbID: "tt0457855",
//         Title: "The Notebook",
//         Year: "2004",
//         Poster:
//           "https://images.unsplash.com/photo-1536440936694-aea7d61c5e15?w=300&h=450&fit=crop",
//         imdbRating: "7.8",
//         Runtime: "123 min",
//         Genre: "Drama, Romance",
//         Director: "Nick Cassavetes",
//         Actors: "Ryan Gosling, Rachel McAdams",
//         Plot: "A poor yet passionate young man falls in love with a rich young woman, giving her a sense of freedom.",
//       },
//     ],
//   };

//   // Get movies for selected categories
//   const getMoviesForCategories = () => {
//     const movies = {};
//     categories.forEach((cat) => {
//       if (moviesByCategory[cat]) {
//         movies[cat] = moviesByCategory[cat];
//       }
//     });
//     return movies;
//   };

//   const movieData = getMoviesForCategories();

//   // Protect route
//   React.useEffect(() => {
//     if (!user.name) {
//       navigate("/");
//     }
//   }, [user, navigate]);

//   return (
//     <div className="min-h-screen bg-black text-white p-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-8 flex justify-between items-center">
//           <div>
//             <h1 className="text-4xl font-bold">Super app</h1>
//             <p className="text-green-500 text-sm mt-2">Discover Movies 🎬</p>
//           </div>
//           <button
//             onClick={() => navigate("/dashboard")}
//             className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded font-bold"
//           >
//             ← Back to Dashboard
//           </button>
//         </div>

//         {/* Movies by Category */}
//         {Object.keys(movieData).length > 0 ? (
//           Object.entries(movieData).map(([category, movies]) => (
//             <div key={category} className="mb-12">
//               <h2 className="text-2xl font-bold mb-6 text-green-500">
//                 {category}
//               </h2>
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//                 {movies.map((movie) => (
//                   <MovieCard
//                     key={movie.imdbID}
//                     movie={movie}
//                     onClick={() => setSelectedMovie(movie)}
//                   />
//                 ))}
//               </div>
//             </div>
//           ))
//         ) : (
//           <div className="text-center text-gray-400 py-12">
//             No movies available for your selected categories
//           </div>
//         )}
//       </div>

//       {/* Movie Modal */}
//       <MovieModal
//         movie={selectedMovie}
//         onClose={() => setSelectedMovie(null)}
//       />
//     </div>
//   );
// };

// export default Movies;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";

const Movies = () => {
  const navigate = useNavigate();
  const user = useStore((state) => state.user);
  const categories = useStore((state) => state.categories);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Mock movie database by category
  const moviesByCategory = {
    Action: [
      {
        imdbID: "tt0468569",
        Title: "The Dark Knight",
        Year: "2008",
        Poster: "https://picsum.photos/seed/darkknight/300/450",
        imdbRating: "9.0",
        Runtime: "152 min",
        Genre: "Action, Crime, Drama",
        Director: "Christopher Nolan",
        Actors: "Christian Bale, Heath Ledger, Aaron Eckhart",
        Plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest tests of his ability to fight injustice.",
      },
      {
        imdbID: "tt1345836",
        Title: "The Dark Knight Rises",
        Year: "2012",
        Poster: "https://picsum.photos/seed/darkknightrises/300/450",
        imdbRating: "8.4",
        Runtime: "164 min",
        Genre: "Action, Crime, Drama",
        Director: "Christopher Nolan",
        Actors: "Christian Bale, Michael Caine, Gary Oldman",
        Plot: "Eight years after the Joker's reign of terror, Batman is forced out of exile.",
      },
      {
        imdbID: "tt0816692",
        Title: "Interstellar",
        Year: "2014",
        Poster: "https://picsum.photos/seed/interstellar/300/450",
        imdbRating: "8.6",
        Runtime: "169 min",
        Genre: "Adventure, Drama, Sci-Fi",
        Director: "Christopher Nolan",
        Actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
        Plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      },
    ],
    Comedy: [
      {
        imdbID: "tt0110912",
        Title: "Pulp Fiction",
        Year: "1994",
        Poster: "https://picsum.photos/seed/pulpfiction/300/450",
        imdbRating: "8.9",
        Runtime: "154 min",
        Genre: "Crime, Drama",
        Director: "Quentin Tarantino",
        Actors: "John Travolta, Samuel L. Jackson, Uma Thurman",
        Plot: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
      },
      {
        imdbID: "tt0141394",
        Title: "Fight Club",
        Year: "1999",
        Poster: "https://picsum.photos/seed/fightclub/300/450",
        imdbRating: "8.8",
        Runtime: "139 min",
        Genre: "Drama",
        Director: "David Fincher",
        Actors: "Brad Pitt, Edward Norton, Helena Bonham Carter",
        Plot: "An insomniac office worker meets a devil-may-care soap maker and forms an underground fight club.",
      },
      {
        imdbID: "tt0109830",
        Title: "Forrest Gump",
        Year: "1994",
        Poster: "https://picsum.photos/seed/forrestgump/300/450",
        imdbRating: "8.8",
        Runtime: "142 min",
        Genre: "Drama, Romance",
        Director: "Robert Zemeckis",
        Actors: "Tom Hanks, Gary Sinise, Sally Field",
        Plot: "The presidencies of Kennedy and Johnson unfold through the perspective of an Alabama man with an IQ of 75.",
      },
    ],
    Drama: [
      {
        imdbID: "tt0111161",
        Title: "The Shawshank Redemption",
        Year: "1994",
        Poster: "https://picsum.photos/seed/shawshank/300/450",
        imdbRating: "9.3",
        Runtime: "142 min",
        Genre: "Drama",
        Director: "Frank Darabont",
        Actors: "Tim Robbins, Morgan Freeman",
        Plot: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
      },
      {
        imdbID: "tt0068646",
        Title: "The Godfather",
        Year: "1972",
        Poster: "https://picsum.photos/seed/godfather/300/450",
        imdbRating: "9.2",
        Runtime: "175 min",
        Genre: "Crime, Drama",
        Director: "Francis Ford Coppola",
        Actors: "Marlon Brando, Al Pacino, James Caan",
        Plot: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant youngest son.",
      },
    ],
    Fantasy: [
      {
        imdbID: "tt0241527",
        Title: "Harry Potter and the Sorcerer's Stone",
        Year: "2001",
        Poster: "https://picsum.photos/seed/harrypotter/300/450",
        imdbRating: "7.6",
        Runtime: "152 min",
        Genre: "Adventure, Family, Fantasy",
        Director: "Chris Columbus",
        Actors: "Daniel Radcliffe, Rupert Grint, Emma Watson",
        Plot: "A young wizard learns he is special when his magical powers are awakened.",
      },
      {
        imdbID: "tt0120338",
        Title: "Titanic",
        Year: "1997",
        Poster: "https://picsum.photos/seed/titanic1997/300/450",
        imdbRating: "7.8",
        Runtime: "194 min",
        Genre: "Drama, Romance",
        Director: "James Cameron",
        Actors: "Leonardo DiCaprio, Kate Winslet",
        Plot: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.",
      },
    ],
    Music: [
      {
        imdbID: "tt1006145",
        Title: "High School Musical",
        Year: "2006",
        Poster: "https://picsum.photos/seed/highschoolmusical/300/450",
        imdbRating: "6.7",
        Runtime: "98 min",
        Genre: "Comedy, Family, Musical",
        Director: "Kenny Ortega",
        Actors: "Zac Efron, Vanessa Hudgens",
        Plot: "Two high school students from different social cliques meet and fall in love while auditioning for the school musical.",
      },
    ],
    Sports: [
      {
        imdbID: "tt0361748",
        Title: "Rocky Balboa",
        Year: "2006",
        Poster: "https://picsum.photos/seed/rockybalboa/300/450",
        imdbRating: "7.5",
        Runtime: "102 min",
        Genre: "Drama, Sport",
        Director: "Sylvester Stallone",
        Actors: "Sylvester Stallone, Antonio Tarver",
        Plot: "Rocky comes out of retirement and fights an up-and-coming boxer.",
      },
    ],
    Thriller: [
      {
        imdbID: "tt0816692",
        Title: "Inception",
        Year: "2010",
        Poster: "https://picsum.photos/seed/inception2010/300/450",
        imdbRating: "8.8",
        Runtime: "148 min",
        Genre: "Action, Sci-Fi, Thriller",
        Director: "Christopher Nolan",
        Actors: "Leonardo DiCaprio, Marion Cotillard, Ellen Page",
        Plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.",
      },
    ],
    Romance: [
      {
        imdbID: "tt0457855",
        Title: "The Notebook",
        Year: "2004",
        Poster: "https://picsum.photos/seed/thenotebook/300/450",
        imdbRating: "7.8",
        Runtime: "123 min",
        Genre: "Drama, Romance",
        Director: "Nick Cassavetes",
        Actors: "Ryan Gosling, Rachel McAdams",
        Plot: "A poor yet passionate young man falls in love with a rich young woman, giving her a sense of freedom.",
      },
    ],
  };

  // Get movies for selected categories
  const getMoviesForCategories = () => {
    const movies = {};
    categories.forEach((cat) => {
      if (moviesByCategory[cat]) {
        movies[cat] = moviesByCategory[cat];
      }
    });
    return movies;
  };

  const movieData = getMoviesForCategories();

  // Protect route
  React.useEffect(() => {
    if (!user.name) {
      navigate("/");
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold">Super app</h1>
            <p className="text-green-500 text-sm mt-2">Discover Movies 🎬</p>
          </div>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded font-bold"
          >
            ← Back to Dashboard
          </button>
        </div>

        {/* Movies by Category */}
        {Object.keys(movieData).length > 0 ? (
          Object.entries(movieData).map(([category, movies]) => (
            <div key={category} className="mb-12">
              <h2 className="text-2xl font-bold mb-6 text-green-500">
                {category}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {movies.map((movie) => (
                  <MovieCard
                    key={movie.imdbID}
                    movie={movie}
                    onClick={() => setSelectedMovie(movie)}
                  />
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-400 py-12">
            No movies available for your selected categories
          </div>
        )}
      </div>

      {/* Movie Modal */}
      <MovieModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
};

export default Movies;