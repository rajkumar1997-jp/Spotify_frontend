import { useParams } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import "./Category.css";

function Category() {
  const { name } = useParams();
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentSong, setCurrentSong] = useState(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(null);

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `https://spotify-backend-kqpp.onrender.com/api/category/category/${name}/`
        );

        // flatten songs
        const allSongs = res.data.data.flatMap(cat => cat.media_files);

        setSongs(allSongs);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, [name]);

  // ▶️ Play selected song
  const playSong = (index) => {
    setCurrentIndex(index);
    setCurrentSong(songs[index]);

    setTimeout(() => {
      audioRef.current.play();
    }, 100);
  };

  // ⏯ Play/Pause
  const togglePlay = () => {
    if (audioRef.current.paused) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  };

  // ⏭ Next
  const nextSong = () => {
    const next = (currentIndex + 1) % songs.length;
    playSong(next);
  };

  // ⏮ Previous
  const prevSong = () => {
    const prev = (currentIndex - 1 + songs.length) % songs.length;
    playSong(prev);
  };

  // 🎵 Update progress
  const handleTimeUpdate = () => {
    setProgress(audioRef.current.currentTime);
  };

  // 📊 Set duration
  const handleLoaded = () => {
    setDuration(audioRef.current.duration);
  };

  // 🎯 Seek
  const handleSeek = (e) => {
    audioRef.current.currentTime = e.target.value;
    setProgress(e.target.value);
  };

  // 🔊 Volume
  const handleVolume = (e) => {
    audioRef.current.volume = e.target.value;
  };

  // 🔁 Auto next
  const handleEnded = () => {
    nextSong();
  };

  return (
    <div className="category-page">
      <h1>{name.toUpperCase()} SONGS</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="song-grid">
          {songs.map((song, index) => (
            <div className="song-card" key={song.id}>
              <img src={song.image} alt="" />
              <h3>{song.title}</h3>

              <button onClick={() => playSong(index)}>
                ▶
              </button>
            </div>
          ))}
        </div>
      )}

      {/* 🎵 PLAYER */}
      {currentSong && (
        <div className="music-player">

          <img src={currentSong.image} alt="" />

          <div className="player-info">
            <h4>{currentSong.title}</h4>

            {/* ⏱ TIME */}
            <div className="time">
              {Math.floor(progress)} / {Math.floor(duration)}
            </div>

            {/* 📊 PROGRESS BAR */}
            <input
              type="range"
              min="0"
              max={duration}
              value={progress}
              onChange={handleSeek}
            />
          </div>

          {/* CONTROLS */}
          <div className="controls">
            <button onClick={prevSong}>⏮</button>
            <button onClick={togglePlay}>⏯</button>
            <button onClick={nextSong}>⏭</button>
          </div>

          {/* 🔊 VOLUME */}
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            onChange={handleVolume}
          />

          <audio
            ref={audioRef}
            src={currentSong.audio}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoaded}
            onEnded={handleEnded}
          />
        </div>
      )}
    </div>
  );
}

export default Category;
