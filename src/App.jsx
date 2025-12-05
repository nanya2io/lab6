import { useState } from "react";
import axios from "axios";

function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const response = await axios.get(
        `https://itunes.apple.com/search?term=${query}&media=music&limit=12`
      );
      setResults(response.data.results);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-950 text-white flex flex-col items-center p-6">
      {/* Header */}
      <h1 className="text-5xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
        🎵 Music Manager
      </h1>

      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        className="w-full max-w-lg flex gap-3 mb-10"
      >
        <input
          type="text"
          placeholder="Search for an artist or album..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-grow p-3 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-5 py-3 rounded-xl font-semibold transition"
        >
          Search
        </button>
      </form>

      {/* Loading State */}
      {loading && <p className="text-gray-400 text-lg">Loading music...</p>}

      {/* Results Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 w-full max-w-6xl">
        {results.map((item) => (
          <div
            key={item.trackId}
            className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-purple-600/30 transform hover:-translate-y-1 transition-all duration-300"
          >
            <img
              src={item.artworkUrl100.replace("100x100bb", "300x300bb")}
              alt={item.trackName}
              className="w-full h-56 object-cover"
            />
            <div className="p-4 flex flex-col justify-between h-36">
              <div>
                <h2 className="font-semibold text-sm sm:text-base truncate">
                  {item.trackName}
                </h2>
                <p className="text-xs text-gray-400 truncate">
                  {item.artistName}
                </p>
              </div>
              <a
                href={item.trackViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 bg-gradient-to-r from-purple-500 to-pink-500 text-center py-2 rounded-lg text-sm font-medium hover:opacity-90 transition"
              >
                🎧 Listen
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* No results message */}
      {!loading && results.length === 0 && (
        <p className="text-gray-400 mt-10 text-sm">
          Try searching for your favorite artist or album!
        </p>
      )}
    </div>
  );
}

export default App;
