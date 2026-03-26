import "./Myfav.css";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Myfav() {
  const [songCategories, setSongCategories] = useState([]);

  const fetchSongs = async () => {
    try {
      const response = await axios.get("https://spotify-backend-kqpp.onrender.com/api/music/get-media/");
      setSongCategories(response.data.data);
    } catch (error) {
      console.error("Error fetching songs:", error);
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  // ✅ ADD TO PLAYLIST
  const handleAdd = (song) => {
    let playlist = JSON.parse(localStorage.getItem("myPlaylist")) || [];

    const exists = playlist.find((item) => item.id === song.id);
    if (exists) {
      alert("Already in playlist ❗");
      return;
    }

    playlist.push(song);
    localStorage.setItem("myPlaylist", JSON.stringify(playlist));

    alert("Added to My Playlist 🎵");
  };

  return (
    <div className="myfav-page">
      <header className="myfav-header">
        <h1>Tamil Songs</h1>
        <p>Explore Tamil songs by category</p>

        {/* 👉 GO TO PLAYLIST PAGE */}
        <Link to="/playlist" className="fav-link">
          🎧 My Playlist
        </Link>
      </header>

      <div className="songs-grid">
        {songCategories.map((category) => (
          <div className="song-card" key={category.id}>
            
            <img
              src={category.image}
              alt={category.title}
            />

            <div className="song-info">
              <h3>{category.title}</h3>
            </div>

            <audio controls>
              <source
                src={category.audio}
                type="audio/mpeg"
              />
            </audio>

            {/* ✅ ADD BUTTON */}
            <button
              className="add-btn"
              onClick={() => handleAdd(category)}
            >
              ➕ Add 
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Myfav;