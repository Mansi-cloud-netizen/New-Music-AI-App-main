import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { usePlayer } from "../../context/PlayerContext";
import { musicApiService } from "./musicApiService";

const DynamicMeditationTracks = () => {
  const { playSong } = usePlayer();
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    musicApiService.searchTracks("meditation music").then(setTracks);
  }, []);

  return (
    <section>
      <h3 className="text-2xl font-bold text-white mb-6">
        New Arrivals
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tracks.map((track) => (
          <div
            key={track.id}
            className="flex items-center justify-between p-4 glass-panel"
          >
            <div className="flex items-center gap-4">
              <img
                src={track.cover}
                alt={track.title}
                className="w-14 h-14 rounded-lg object-cover"
              />
              <div>
                <h4 className="text-white">{track.title}</h4>
                <p className="text-gray-400 text-sm">{track.artist}</p>
              </div>
            </div>

            <button onClick={() => playSong(track)}>
              <Play size={20} className="text-white" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DynamicMeditationTracks;
