import React, { useState } from "react";
import { usePlaylist } from "../context/PlaylistContext";
import { usePlayer } from "../context/PlayerContext";
import { Play, Trash2, ArrowLeft, Plus } from "lucide-react";

const Library = () => {
  const { playlists, removeSongFromPlaylist, createPlaylist } = usePlaylist();
  const { playSong } = usePlayer();

  const [activePlaylist, setActivePlaylist] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState("");

  /* ---------------- Playlist List View ---------------- */
  if (!activePlaylist) {
    return (
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-white">Your Library</h1>

          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
          >
            <Plus size={18} />
            Add Playlist
          </button>
        </div>

        {/* Create Playlist Input */}
        {showCreate && (
          <div className="flex gap-2 max-w-sm">
            <input
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              placeholder="Playlist name"
              className="flex-1 px-3 py-2 rounded-lg bg-white/5 text-white outline-none"
            />
            <button
              onClick={() => {
                if (!newPlaylistName.trim()) return;
                createPlaylist(newPlaylistName.trim());
                setNewPlaylistName("");
                setShowCreate(false);
              }}
              className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white"
            >
              Create
            </button>
          </div>
        )}

        {Object.keys(playlists).length === 0 && (
          <p className="text-gray-400">No playlists yet</p>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.keys(playlists).map((name) => (
            <div
              key={name}
              onClick={() => setActivePlaylist(name)}
              className="bg-white/5 hover:bg-white/10 transition rounded-xl p-4 cursor-pointer"
            >
              <div className="h-32 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                <Play size={32} className="text-white opacity-80" />
              </div>

              <p className="text-white font-medium mt-3 truncate">
                {name}
              </p>
              <p className="text-sm text-gray-400">
                {playlists[name].length} songs
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ---------------- Playlist Detail View ---------------- */
  const songs = playlists[activePlaylist];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <ArrowLeft
          onClick={() => setActivePlaylist(null)}
          className="cursor-pointer text-gray-400 hover:text-white"
        />
        <h1 className="text-2xl font-semibold text-white">
          {activePlaylist}
        </h1>
      </div>

      {songs.length === 0 && (
        <p className="text-gray-400">This playlist is empty</p>
      )}

      {/* Songs */}
      <div className="space-y-2">
        {songs.map((song, index) => (
          <div
            key={`${song.videoId}-${index}`}
            onClick={() => playSong(song)}
            className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/5 cursor-pointer"
          >
            {/* Left */}
            <div className="flex items-center gap-4 min-w-0">
              <img
                src={
                  song.cover ||
                  song.thumbnail ||
                  song.image ||
                  song.snippet?.thumbnails?.medium?.url ||
                  "/placeholder.png"
                }
                className="w-12 h-12 rounded-lg object-cover"
              />

              <div className="min-w-0">
                <p className="text-white truncate">{song.title}</p>
                <p className="text-sm text-gray-400 truncate">
                  {song.artist || "Unknown"}
                </p>
              </div>
            </div>

            {/* Right */}
            <Trash2
              size={18}
              onClick={(e) => {
                e.stopPropagation();
                removeSongFromPlaylist(activePlaylist, index);
              }}
              className="text-gray-400 hover:text-red-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Library;
