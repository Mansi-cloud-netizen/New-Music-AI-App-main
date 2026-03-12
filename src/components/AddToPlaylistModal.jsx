import React from "react";
import { usePlaylist } from "../context/PlaylistContext";

const AddToPlaylistModal = ({ song, onClose }) => {
  const { playlists, addSongToPlaylist } = usePlaylist();

  const handleAdd = (playlistName) => {
    addSongToPlaylist(playlistName, song);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center">
      <div className="bg-[#121212] rounded-xl p-5 w-80">
        <h2 className="text-white font-semibold mb-4">
          Add to playlist
        </h2>

        <div className="space-y-2">
          {Object.keys(playlists).map((name) => (
            <button
              key={name}
              onClick={() => handleAdd(name)}
              className="w-full text-left px-4 py-2 rounded-lg hover:bg-white/10 text-white"
            >
              {name}
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          className="mt-4 text-sm text-gray-400 hover:text-white"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default AddToPlaylistModal;
