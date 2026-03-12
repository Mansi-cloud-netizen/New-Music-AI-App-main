import { useState } from "react";
import { supabase } from "../supabaseClient";

const UploadSong = ({ user }) => {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");

  const uploadSong = async () => {
    if (!file || !title) return alert("Missing fields");

    const fileName = `${Date.now()}-${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from("songs")
      .upload(fileName, file);

    if (uploadError) {
      alert(uploadError.message);
      return;
    }

    const { data } = supabase.storage
      .from("songs")
      .getPublicUrl(fileName);

    await supabase.from("songs").insert({
      title,
      artist: user.email,
      file_path: data.publicUrl,
      user_id: user.id,
    });

    alert("Song uploaded!");
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Song Title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="file"
        accept="audio/*"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button onClick={uploadSong}>Upload</button>
    </div>
  );
};

export default UploadSong;
