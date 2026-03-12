import React from "react";
import { artists } from "../data/mockData";
import { usePlayer } from "../context/PlayerContext";

const Artists = () => {
  const { playSong } = usePlayer();

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-white">Artists</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {artists.map((artist) => (
          <div
            key={artist.id}
            className="glass-panel p-6 flex flex-col items-center cursor-pointer rounded-2xl hover:bg-white/10"
            onClick={() =>
              playSong({
                title: artist.name,
                artist: artist.name,
                videoId: artist.videoId,
              })
            }
          >
            <div className="w-40 h-40 rounded-full overflow-hidden mb-4 border-4 border-white/5">
              <img
                src={artist.image}
                alt={artist.name}
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-xl font-bold text-white text-center">
              {artist.name}
            </h3>
            <p className="text-sm text-[var(--accent-secondary)] mt-1">
              {artist.genre}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Artists;
