import { createContext, useContext, useEffect, useState } from "react";

const PlaylistContext = createContext(null);

export const PlaylistProvider = ({ children }) => {
  /* ---------------- State ---------------- */
  const [playlists, setPlaylists] = useState(() => {
    const stored = localStorage.getItem("playlists");
    return stored
      ? JSON.parse(stored)
      : {
          Favorites: [],
          Chill: [],
          Workout: [],
        };
  });

  /* ---------------- Persist to localStorage ---------------- */
  useEffect(() => {
    localStorage.setItem("playlists", JSON.stringify(playlists));
  }, [playlists]);

  /* ---------------- Add Song ---------------- */
  const addSongToPlaylist = (playlistName, song) => {
    setPlaylists((prev) => ({
      ...prev,
      [playlistName]: [...prev[playlistName], song],
    }));
  };

  /* ---------------- Remove Song ---------------- */
  const removeSongFromPlaylist = (playlistName, index) => {
    setPlaylists((prev) => ({
      ...prev,
      [playlistName]: prev[playlistName].filter((_, i) => i !== index),
    }));
  };

  /* ---------------- Create Playlist ---------------- */
  const createPlaylist = (name) => {
    if (!name || playlists[name]) return;

    setPlaylists((prev) => ({
      ...prev,
      [name]: [],
    }));
  };

  /* ---------------- Delete Playlist ---------------- */
  const deletePlaylist = (name) => {
    setPlaylists((prev) => {
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });
  };

  return (
    <PlaylistContext.Provider
      value={{
        playlists,
        addSongToPlaylist,
        removeSongFromPlaylist,
        createPlaylist,
        deletePlaylist,
      }}
    >
      {children}
    </PlaylistContext.Provider>
  );
};

/* ---------------- Hook ---------------- */
export const usePlaylist = () => useContext(PlaylistContext);
    