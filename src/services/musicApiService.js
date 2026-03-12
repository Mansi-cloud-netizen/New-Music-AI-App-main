import axios from "axios";

const API_URL = "https://youtube-music-api3.p.rapidapi.com/search";

const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY;
const RAPIDAPI_HOST = "youtube-music-api3.p.rapidapi.com";

export const musicApiService = {
  searchTracks: async (query) => {
    if (!query) return [];

    try {
      const response = await axios.get(API_URL, {
        params: {
          q: query,
          type: "song",
        },
        headers: {
          "X-RapidAPI-Key": RAPIDAPI_KEY,
          "X-RapidAPI-Host": RAPIDAPI_HOST,
        },
      });

      const songs = response.data?.result || [];

      return songs.map((song) => ({
        id: song.videoId,
        title: song.title,
        artist: song.artists?.[0]?.name || "Unknown",
        videoId: song.videoId,
        cover: song.thumbnails?.[0]?.url || "",
        duration: song.duration || "",
      }));
    } catch (error) {
      console.error("YouTube Music API Error:", error);
      return [];
    }
  },
};
