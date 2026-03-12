import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSongsByChannel } from "../services/musicApiService";
import SongCard from "../components/SongCard";

const ArtistSongs = () => {
  const { channelId } = useParams();
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSongs = async () => {
      setLoading(true);
      const results = await getSongsByChannel(channelId);
      setSongs(results);
      setLoading(false);
    };

    fetchSongs();
  }, [channelId]);

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-white">
        Artist Songs
      </h2>

      {loading ? (
        <p className="text-gray-400">Loading songs...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {songs.map((song) => (
            <SongCard key={song.videoId} song={song} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ArtistSongs;
