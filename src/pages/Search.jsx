import React, { useEffect, useState } from "react";
import {
  Search as SearchIcon,
  Loader,
  Heart,
  MoreHorizontal,
  Clock,
} from "lucide-react";
import { musicApiService } from "../services/musicApiService";
import { usePlayer } from "../context/PlayerContext";
import AddToPlaylistModal from "../components/AddToPlaylistModal";

const MAX_HISTORY = 8;

const Search = () => {
  const { playSong } = usePlayer();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const [likedSongs, setLikedSongs] = useState({});
  const [selectedSong, setSelectedSong] = useState(null);

  const [searchHistory, setSearchHistory] = useState(() => {
    const stored = localStorage.getItem("searchHistory");
    return stored ? JSON.parse(stored) : [];
  });

  const [showSuggestions, setShowSuggestions] = useState(false);

  /* ---------------- Helpers ---------------- */
  const getSongImage = (song) =>
    song.cover ||
    song.thumbnail ||
    song.image ||
    song.snippet?.thumbnails?.medium?.url ||
    "/placeholder.png";

  const toggleLike = (id) => {
    setLikedSongs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  /* ---------------- Search Execution ---------------- */
  const executeSearch = async (searchTerm) => {
    if (!searchTerm) return;

    setLoading(true);
    setShowSuggestions(false);

    try {
      const data = await musicApiService.searchTracks(searchTerm);
      setResults(data);

      // ✅ Add to history ONLY here
      setSearchHistory((prev) => {
        const updated = [
          searchTerm,
          ...prev.filter((q) => q !== searchTerm),
        ].slice(0, MAX_HISTORY);

        localStorage.setItem("searchHistory", JSON.stringify(updated));
        return updated;
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- Suggestions ---------------- */
  const suggestions = query
    ? searchHistory.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  /* ---------------- UI ---------------- */
  return (
    <div className="space-y-6 min-h-screen pb-28">
      {/* Search Bar */}
      <div className="sticky top-0 bg-[#050505]/95 backdrop-blur-xl z-20 p-3">
        <div className="relative max-w-2xl">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowSuggestions(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                executeSearch(query);
              }
            }}
            placeholder="Search songs, artists..."
            className="w-full bg-white/10 border border-white/10 rounded-full py-3 pl-12 pr-6 text-white focus:outline-none"
          />

          {loading && (
            <Loader className="absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-gray-400" />
          )}

          {/* Suggestions Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-14 left-0 right-0 bg-[#121212] rounded-xl shadow-xl overflow-hidden z-30">
              {suggestions.map((item, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setQuery(item);
                    executeSearch(item);
                  }}
                  className="flex items-center gap-3 px-4 py-3 hover:bg-white/10 cursor-pointer"
                >
                  <Clock size={14} className="text-gray-400" />
                  <span className="text-white">{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Initial History View */}
      {!query && searchHistory.length > 0 && (
        <div className="px-4 space-y-3">
          <p className="text-gray-400 text-sm">Recent searches</p>
          {searchHistory.map((item, index) => (
            <div
              key={index}
              onClick={() => {
                setQuery(item);
                executeSearch(item);
              }}
              className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/5 cursor-pointer"
            >
              <Clock size={14} className="text-gray-400" />
              <span className="text-white">{item}</span>
            </div>
          ))}
        </div>
      )}

      {/* No Results */}
      {!loading && query && results.length === 0 && (
        <p className="text-center text-gray-500">
          No results found for "{query}"
        </p>
      )}

      {/* Results */}
      <div className="space-y-1">
        {results.map((song) => (
          <div
            key={song.videoId}
            onClick={() => playSong(song)}
            className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/5 cursor-pointer"
          >
            <div className="flex items-center gap-4 min-w-0">
              <img
                src={getSongImage(song)}
                className="w-14 h-14 rounded-lg object-cover bg-neutral-800"
              />

              <div className="min-w-0">
                <p className="text-white truncate">{song.title}</p>
                <p className="text-sm text-gray-400 truncate">
                  {song.artist || "Unknown"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Heart
                size={18}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLike(song.videoId);
                }}
                className={`cursor-pointer ${
                  likedSongs[song.videoId]
                    ? "text-red-500 fill-red-500"
                    : "text-gray-400"
                }`}
              />

              <MoreHorizontal
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSong(song);
                }}
                className="text-gray-400 hover:text-white"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Add to Playlist Modal */}
      {selectedSong && (
        <AddToPlaylistModal
          song={selectedSong}
          onClose={() => setSelectedSong(null)}
        />
      )}
    </div>
  );
};

export default Search;
