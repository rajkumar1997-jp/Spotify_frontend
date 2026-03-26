import "./About.css";

function About() {
  return (
    <div className="about-page">
      {/* HERO SECTION */}
      <header className="about-hero">
        <h1>About This Spotify Clone</h1>
        <p>
          Your personal music space, designed with React. Stream, save, and enjoy
          your favorite tunes anytime.
        </p>
      </header>

      {/* FEATURES SECTION */}
      <section className="about-features">
        <div className="feature-card">
          <h2>🎵 Explore Music</h2>
          <p>
            Browse the hottest tracks, trending albums, and curated playlists
            to keep your music vibe alive.
          </p>
        </div>

        <div className="feature-card">
          <h2>❤️ Save Favorites</h2>
          <p>
            Mark songs you love, create your own playlists, and easily access them
            whenever you want.
          </p>
        </div>

        <div className="feature-card">
          <h2>📂 Custom Playlists</h2>
          <p>
            Build personalized playlists for work, workout, party, or just chilling.
            Music your way.
          </p>
        </div>

        <div className="feature-card highlight">
          <h2>⚡ Built with React</h2>
          <p>
            This project uses component-based architecture, routing with React Router,
            and clean CSS styling to deliver a modern music app interface.
          </p>
        </div>
      </section>

      {/* IMAGE/ILLUSTRATION SECTION */}
      <section className="about-image-section">
        <img
          src="https://images.unsplash.com/photo-1511379938547-c1f69419868d"
          alt="music illustration"
        />
      </section>

      {/* FOOTER NOTE */}
      <footer className="about-footer">
        <p>© 2026 Spotify Clone — Made with ❤️ using React</p>
      </footer>
    </div>
  );
}

export default About;
