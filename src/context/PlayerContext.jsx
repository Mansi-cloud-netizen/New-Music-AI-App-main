import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { supabase } from "../supabaseClient";
import { useAuth } from "./AuthContext";

const PlayerContext = createContext(null);

export const PlayerProvider = ({ children }) => {
  const audioRef = useRef(null);
  const { user } = useAuth();

  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sourceType, setSourceType] = useState(null);

  const listenStartRef = useRef(null);

  /* ---------- INIT AUDIO ---------- */
  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.preload = "metadata";

    const handleEnded = () => {
      saveListeningTime();
      setIsPlaying(false);
    };

    audioRef.current.addEventListener("ended", handleEnded);

    return () => {
      saveListeningTime();
      audioRef.current.pause();
      audioRef.current.removeEventListener("ended", handleEnded);
    };
  }, []);

  /* ---------- SAVE LISTENING TIME ---------- */
  const saveListeningTime = async () => {
    if (!user || !currentSong || !listenStartRef.current) return;

    const listenedSeconds = Math.floor(
      (Date.now() - listenStartRef.current) / 1000
    );

    // Ignore accidental clicks
    if (listenedSeconds < 5) {
      listenStartRef.current = null;
      return;
    }

    await supabase.from("listening_history").insert({
      user_id: user.id,
      song_id: currentSong.id,
      listened_seconds: listenedSeconds,
    });

    listenStartRef.current = null;
  };

  /* ---------- PLAY SONG ---------- */
  const playSong = async (song) => {
    if (!song) return;

    // Save previous song time
    saveListeningTime();

    setCurrentSong(song);

    /* AUDIO */
    if (song.audioUrl) {
      setSourceType("audio");

      if (!audioRef.current) return;

      audioRef.current.pause();
      audioRef.current.src = song.audioUrl;

      try {
        await audioRef.current.play();
        setIsPlaying(true);
        listenStartRef.current = Date.now();
      } catch (err) {
        console.error("Audio play failed:", err);
      }
    }

    /* YOUTUBE */
    if (song.videoId) {
      setSourceType("youtube");
      setIsPlaying(true);
      listenStartRef.current = Date.now();
    }
  };

  /* ---------- TOGGLE PLAY ---------- */
  const togglePlay = async () => {
    if (!currentSong) return;

    if (sourceType === "audio" && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        saveListeningTime();
        setIsPlaying(false);
      } else {
        await audioRef.current.play();
        listenStartRef.current = Date.now();
        setIsPlaying(true);
      }
    }

    if (sourceType === "youtube") {
      if (isPlaying) {
        saveListeningTime();
      } else {
        listenStartRef.current = Date.now();
      }
      setIsPlaying((prev) => !prev);
    }
  };

  /* ---------- PAUSE ---------- */
  const pause = () => {
    if (sourceType === "audio" && audioRef.current) {
      audioRef.current.pause();
    }
    saveListeningTime();
    setIsPlaying(false);
  };

  return (
    <PlayerContext.Provider
      value={{
        playSong,
        togglePlay,
        pause,
        currentSong,
        isPlaying,
        sourceType,
        audioRef,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

/* ---------- HOOK ---------- */
export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error("usePlayer must be used within PlayerProvider");
  }
  return context;
};
