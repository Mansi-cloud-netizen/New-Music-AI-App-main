import { useState } from "react";
import { Heart, MoreVertical, Play } from "lucide-react";
import { usePlaylist } from "../context/PlaylistContext";

export default function SongCard({ song, onPlay }) {
  const { addSongToPlaylist } = usePlaylist();

  const [liked, setLiked] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: 12,
        borderRadius: 10,
        background: "#111",
        marginBottom: 12,
        position: "relative",
      }}
    >
      {/* Cover */}
      <img
        src={song.cover}
        alt={song.title}
        style={{
          width: 56,
          height: 56,
          borderRadius: 8,
          objectFit: "cover",
        }}
      />

      {/* Info */}
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600 }}>{song.title}</div>
        <div style={{ fontSize: 13, opacity: 0.6 }}>
          {song.artist}
        </div>
      </div>

      {/* Controls */}
      <Play
        size={20}
        style={{ cursor: "pointer" }}
        onClick={onPlay}
      />

      <Heart
        size={20}
        color={liked ? "red" : "white"}
        fill={liked ? "red" : "none"}
        style={{ cursor: "pointer" }}
        onClick={() => setLiked(!liked)}
      />

      <MoreVertical
        size={20}
        style={{ cursor: "pointer" }}
        onClick={() => setOpenMenu(!openMenu)}
      />

      {/* Dropdown */}
      {openMenu && (
        <div
          style={{
            position: "absolute",
            top: 55,
            right: 10,
            background: "#222",
            borderRadius: 8,
            padding: 8,
            zIndex: 10,
          }}
        >
          <div
            style={{ padding: 6, cursor: "pointer" }}
            onClick={() => {
              addSongToPlaylist(song);
              setOpenMenu(false);
            }}
          >
            ➕ Add to Library
          </div>
        </div>
      )}
    </div>
  );
}
