import { useEffect, useState } from "react";
import "../Myplaylist/Myplaylist.css";

function MyPlaylist() {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("myPlaylist")) || [];
    setSongs(data);
  }, []);

  // ❌ REMOVE SONG
  const handleRemove = (id) => {
    const updated = songs.filter((song) => song.id !== id);
    setSongs(updated);
    localStorage.setItem("myPlaylist", JSON.stringify(updated));
  };

  return (
    <div className="myfav-page">
      <h1>🎧 My Playlist</h1>

      <div className="songs-grid">
        {songs.map((song) => (
          <div className="song-card" key={song.id}>
            
            <img
              src={song.image}
              alt={song.title}
            />

            <div className="song-info">
              <h3>{song.title}</h3>
            </div>

            <audio controls>
              <source
                src={song.audio}
                type="audio/mpeg"
              />
            </audio>

            <button
              className="remove-btn"
              onClick={() => handleRemove(song.id)}
            >
              ❌
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default MyPlaylist;
