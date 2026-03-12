import React, { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { supabase } from "../supabaseClient";
import { usePlayer } from "../context/PlayerContext";
import { musicApiService } from "../services/musicApiService";

/* 🎞 HERO SLIDES */
const slides = [
  {
    id: 1,
    title: "Feel the Beat",
    subtitle: "Trending music from around the world",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070",
  },
  {
    id: 2,
    title: "Top Global Hits",
    subtitle: "Music that rules the charts",
    image:
      "https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=2070",
  },
  {
    id: 3,
    title: "Vibe Mode On",
    subtitle: "Non-stop beats & melodies",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070",
  },
  {
    id: 4,
    title: "Music for You",
    subtitle: "Handpicked trending tracks",
    image:
      "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070",
  },
  {
    id: 5,
    title: "Global Grooves",
    subtitle: "Listen. Feel. Repeat.",
    image:
      "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=2070",
  },
];

const Home = () => {
  const { playSong } = usePlayer();

  const [currentSlide, setCurrentSlide] = useState(0);
  const [globalHits, setGlobalHits] = useState([]);
  const [uploadedSongs, setUploadedSongs] = useState([]);

  /* 🔁 HERO CAROUSEL AUTO SLIDE */
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  /* 🔥 FETCH TRENDING GLOBAL HITS */
  useEffect(() => {
    const fetchHits = async () => {
      const hits = await musicApiService.searchTracks("top global hits 2024");
      setGlobalHits(hits.slice(0, 5));
    };
    fetchHits();
  }, []);

  /* 🎧 FETCH UPLOADED SONGS */
  useEffect(() => {
    supabase
      .from("songs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(8)
      .then(({ data }) => setUploadedSongs(data || []));
  }, []);

  return (
    <div className="space-y-14 pb-10 text-white">

      {/* ================= HERO CAROUSEL ================= */}
      <section className="relative h-[60vh] rounded-2xl overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              className="w-full h-full object-cover"
              alt={slide.title}
            />
            <div className="absolute inset-0 bg-black/60 flex flex-col justify-center px-10">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {slide.title}
              </h1>
              <p className="text-lg text-gray-300 max-w-xl">
                {slide.subtitle}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* ================= TRENDING GLOBAL HITS ================= */}
      <section>
        <h2 className="text-2xl font-bold mb-6">🔥 Trending Global Hits</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {globalHits.map((song, index) => (
            <div
              key={song.videoId}
              onClick={() =>
                playSong({
                  title: song.title,
                  artist: song.artist,
                  videoId: song.videoId,
                })
              }
              className="cursor-pointer bg-white/5 hover:bg-white/10 transition rounded-xl p-4"
            >
              <div className="relative aspect-square rounded-lg overflow-hidden mb-3">
                <img
                  src={slides[index % slides.length].image}
                  className="w-full h-full object-cover"
                  alt={song.title}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition">
                  <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center">
                    <Play fill="white" />
                  </div>
                </div>
              </div>

              <h4 className="font-semibold truncate">{song.title}</h4>
              <p className="text-sm text-gray-400 truncate">{song.artist}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= JUMP BACK IN ================= */}
      <section>
        <h2 className="text-2xl font-bold mb-6">🎧 Jump Back In</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {uploadedSongs.map((song) => (
            <div
              key={song.id}
              onClick={() =>
                playSong({
                  title: song.title,
                  artist: song.artist,
                  audioUrl: song.audio_url,
                })
              }
              className="cursor-pointer bg-white/5 hover:bg-white/10 transition rounded-xl p-4"
            >
              <div className="relative aspect-square rounded-lg overflow-hidden mb-3 bg-gray-800 flex items-center justify-center">
                <Play size={32} />
              </div>

              <h4 className="font-semibold truncate">{song.title}</h4>
              <p className="text-sm text-gray-400 truncate">
                {song.artist || "Uploaded Song"}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
