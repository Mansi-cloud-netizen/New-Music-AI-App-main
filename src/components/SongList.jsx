import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { usePlayer } from "../context/PlayerContext";

const SongList = ({ user }) => {
  const [songs, setSongs] = useState([]);
  const { playSong } = usePlayer();

  useEffect(() => {
    fetchSongs();
  }, []);

  const fetchSongs = async () => {
    const { data } = await supabase.from("songs").select("*").order("created_at", { ascending: false });
    setSongs(data);
  };

  const deleteSong = async (song) => {
    await supabase.from("songs").delete().eq("id", song.id);
    fetchSongs();
  };

  return (
    <div>
      {songs.map((song) => (
        <div key={song.id}>
          <span onClick={() => playSong(song)}>
            🎵 {song.title} - {song.artist}
          </span>

          {user?.id === song.user_id && (
            <button onClick={() => deleteSong(song)}>❌ Delete</button>
          )}
        </div>
      ))}
    </div>
  );
};

export default SongList;
