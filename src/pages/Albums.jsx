import React from "react";
import { albums } from "../data/mockData";
import { Play } from "lucide-react";
import { usePlayer } from "../context/PlayerContext";

const Albums = () => {
  const { playSong } = usePlayer();

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-white">Albums</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {albums.map((album) => (
          <div
            key={album.id}
            className="group cursor-pointer"
            onClick={() =>
              playSong({
                title: album.title,
                artist: album.artist,
                videoId: album.videoId,
              })
            }
          >
            <div className="aspect-square rounded-2xl overflow-hidden mb-4 shadow-xl relative bg-gray-800">
              <img
                src={album.cover}
                alt={album.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="w-14 h-14 bg-[var(--accent-primary)] rounded-full flex items-center justify-center text-white">
                  <Play fill="currentColor" size={24} className="ml-1" />
                </button>
              </div>
            </div>

            <h3 className="font-bold text-white text-lg truncate">
              {album.title}
            </h3>
            <p className="text-gray-400 text-sm">
              {album.artist} • {album.year}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Albums;
