import React, { useEffect, useRef, useState } from "react";
import YouTube from "react-youtube";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Repeat,
} from "lucide-react";
import { usePlayer } from "../context/PlayerContext";

const MusicPlayer = () => {
  const { currentSong, queue, playNext, playPrev } = usePlayer();
  const playerRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(70);
  const [loop, setLoop] = useState(false);

  useEffect(() => {
    setIsPlaying(true);
    setProgress(0);
  }, [currentSong]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (playerRef.current && isPlaying) {
        const current = playerRef.current.getCurrentTime();
        const total = playerRef.current.getDuration();
        setProgress(current);
        setDuration(total);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  if (!currentSong) return null;

  const onReady = (e) => {
    playerRef.current = e.target;
    e.target.setVolume(volume);
    e.target.playVideo();
  };

  const togglePlay = () => {
    if (!playerRef.current) return;

    isPlaying
      ? playerRef.current.pauseVideo()
      : playerRef.current.playVideo();

    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const time = Number(e.target.value);
    playerRef.current.seekTo(time, true);
    setProgress(time);
  };

  const handleVolume = (e) => {
    const vol = Number(e.target.value);
    setVolume(vol);
    playerRef.current.setVolume(vol);
  };

  const onEnd = () => {
    if (loop) {
      playerRef.current.playVideo();
    } else {
      playNext();
    }
  };

  return (
    <>
      {/* 🔇 Hidden YouTube Engine */}
      <div className="hidden">
        <YouTube
          videoId={currentSong.videoId}
          onReady={onReady}
          onEnd={onEnd}
          opts={{
            height: "0",
            width: "0",
            playerVars: { autoplay: 1 },
          }}
        />
      </div>

      {/* 🎵 Player Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-xl border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 space-y-3">

          {/* Progress Bar */}
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={progress}
            onChange={handleSeek}
            className="w-full accent-[var(--accent-primary)]"
          />

          <div className="flex items-center justify-between">
            {/* Song Info */}
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-black font-bold">
                🎵
              </div>
              <div className="min-w-0">
                <p className="text-white font-semibold truncate">
                  {currentSong.title}
                </p>
                <p className="text-sm text-gray-400 truncate">
                  {currentSong.artist}
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4">
              <button onClick={playPrev}>
                <SkipBack className="text-white" />
              </button>

              <button
                onClick={togglePlay}
                className="w-12 h-12 rounded-full bg-[var(--accent-primary)] flex items-center justify-center text-black"
              >
                {isPlaying ? <Pause /> : <Play />}
              </button>

              <button onClick={playNext}>
                <SkipForward className="text-white" />
              </button>
            </div>

            {/* Volume + Loop */}
            <div className="flex items-center gap-3">
              <Repeat
                onClick={() => setLoop(!loop)}
                className={`cursor-pointer ${
                  loop ? "text-[var(--accent-primary)]" : "text-white"
                }`}
              />
              <Volume2 className="text-white" />
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={handleVolume}
                className="w-24 accent-[var(--accent-primary)]"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MusicPlayer;
