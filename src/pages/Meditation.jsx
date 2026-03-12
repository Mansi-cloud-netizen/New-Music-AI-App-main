import React from "react";
import { Wind, CloudRain, Sun, Moon, Play } from "lucide-react";
import { usePlayer } from "../context/PlayerContext";
import DynamicMeditationTracks from "../components/MusicApi/DynamicMeditationTracks";

const Meditation = () => {
  const { playSong } = usePlayer();

  const soundscapes = [
    {
      title: "Forest Rain",
      icon: CloudRain,
      color: "from-blue-400 to-blue-600",
      videoId: "OdIJ2x3nxzQ", // rain sounds
    },
    {
      title: "Zen Garden",
      icon: Wind,
      color: "from-green-400 to-green-600",
      videoId: "6p_yaNFSYao",
    },
    {
      title: "Morning Light",
      icon: Sun,
      color: "from-orange-300 to-yellow-500",
      videoId: "hHW1oY26kxQ",
    },
    {
      title: "Deep Sleep",
      icon: Moon,
      color: "from-indigo-400 to-purple-600",
      videoId: "DWcJFNfaw9c",
    },
  ];

  return (
    <div className="space-y-10">
      {/* HERO */}
      <div className="relative rounded-3xl overflow-hidden h-64 bg-gradient-to-r from-teal-900 via-emerald-900 to-green-900 flex items-center px-10">
        <div className="space-y-2">
          <h2 className="text-4xl font-serif italic text-white/90">
            Find your center.
          </h2>
          <p className="text-emerald-100/80 max-w-md">
            Curated soundscapes and frequencies for mindfulness.
          </p>
        </div>
      </div>

      {/* AMBIENT */}
      <section>
        <h3 className="text-2xl font-bold text-white mb-6">
          Ambient Soundscapes
        </h3>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {soundscapes.map((item, idx) => (
            <div
              key={idx}
              onClick={() => playSong(item)}
              className="glass-panel p-6 flex flex-col items-center space-y-4 cursor-pointer rounded-2xl"
            >
              <div
                className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center`}
              >
                <item.icon size={32} className="text-white" />
              </div>

              <h4 className="text-white">{item.title}</h4>

              <Play size={18} className="text-white opacity-70" />
            </div>
          ))}
        </div>
      </section>

      {/* API MUSIC */}
      <DynamicMeditationTracks />

      {/* GUIDED */}
      <section>
        <h3 className="text-2xl font-bold text-white mb-6">
          Guided Sessions
        </h3>

        {[1, 2, 3].map((i) => (
          <div
            key={i}
            onClick={() =>
              playSong({
                title: `Mindfulness Basics ${i}`,
                videoId: "inpok4MKVLM", // guided meditation
              })
            }
            className="flex justify-between p-4 glass-panel cursor-pointer"
          >
            <div>
              <h4 className="text-white">
                Mindfulness Basics {i}
              </h4>
              <p className="text-gray-400 text-sm">
                10 min • Breathwork
              </p>
            </div>

            <Play size={20} className="text-white" />
          </div>
        ))}
      </section>
    </div>
  );
};

export default Meditation;
