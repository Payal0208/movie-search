import { useState } from "react";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "854416a";

  const searchMovies = async () => {
    if (!searchTerm) return;

    setLoading(true);
    setError("");
    setSelectedMovie(null);

     const response = await fetch(
   `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm.trim()}`
   );
    const data = await response.json();

    if (data.Response === "False") {
      setMovies([]);
      setError("No movies found.");
    } else {
      setMovies(data.Search);
    }

    setLoading(false);
  };

  const getMovieDetails = async (id) => {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
    );
    const data = await response.json();
    setSelectedMovie(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">

      {/* Header */}
      <div className="text-center pt-16">
        <h1 className="text-5xl font-extrabold tracking-wide">
          🎬 Movie Explorer
        </h1>
        <p className="text-gray-400 mt-3 text-lg">
          Discover movies instantly
        </p>
      </div>

      {/* Search Bar */}
      <div className="flex justify-center mt-10 px-4">
        <div className="flex w-full max-w-2xl shadow-2xl">
          <input
            type="text"
            placeholder="Search movies..."
            className="flex-1 px-6 py-4 rounded-l-full bg-gray-800 text-white outline-none placeholder-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchMovies()}
          />
          <button
            onClick={searchMovies}
            className="bg-blue-600 px-8 rounded-r-full hover:bg-blue-700 transition font-semibold"
          >
            Search
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <p className="text-center mt-10 text-blue-400 animate-pulse">
          Searching movies...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="text-center mt-10 text-red-400">
          {error}
        </p>
      )}

      {/* Movies Grid */}
      <div className="mt-14 px-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            onClick={() => getMovieDetails(movie.imdbID)}
            className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300 cursor-pointer"
          >
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/300x450"
              }
              alt={movie.Title}
              className="w-full h-72 object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold text-lg truncate">
                {movie.Title}
              </h2>
              <p className="text-gray-400 text-sm">
                {movie.Year}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedMovie && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center px-4 z-50">
          <div className="bg-gray-900 rounded-2xl max-w-4xl w-full p-6 relative shadow-2xl animate-fadeIn">

            <button
              onClick={() => setSelectedMovie(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
            >
              ✖
            </button>

            <div className="flex flex-col md:flex-row gap-8">
              <img
                src={selectedMovie.Poster}
                alt={selectedMovie.Title}
                className="w-64 rounded-xl shadow-lg"
              />

              <div>
                <h2 className="text-3xl font-bold">
                  {selectedMovie.Title}
                </h2>
                <p className="text-gray-400 mt-1">
                  {selectedMovie.Year} • {selectedMovie.Runtime}
                </p>

                <p className="mt-4 text-gray-300 leading-relaxed">
                  {selectedMovie.Plot}
                </p>

                <div className="mt-6 space-y-2 text-sm">
                  <p>⭐ Rating: {selectedMovie.imdbRating}</p>
                  <p>🎭 Actors: {selectedMovie.Actors}</p>
                  <p>🎬 Director: {selectedMovie.Director}</p>
                  <p>🎞 Genre: {selectedMovie.Genre}</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      <div className="h-16"></div>
    </div>
  );
}

export default App;