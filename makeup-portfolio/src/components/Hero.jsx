import React from "react";
import "./Hero.css"; // layout & overlay styling

export default function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: "url('/images/bridal1.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        color: "white",
      }}
    >
      <div className="hero-overlay">
        {/* Profile Photo */}
        <div className="profile-photo">
          <img src="/images/profile.jpg" alt="Your Name" />
        </div>

        {/* Info & Contact Links */}
        <div className="hero-info">
          <h1>Your Name</h1>
          <p className="description">
            Professional Makeup Artist specializing in Bridal and Party looks.
            Crafting beauty with elegance and creativity.
          </p>

          <div className="contacts">
            <a href="mailto:youremail@example.com">📧 Email</a>
            <a href="https://instagram.com/yourprofile" target="_blank" rel="noreferrer">📸 Instagram</a>
            <a href="https://youtube.com/yourchannel" target="_blank" rel="noreferrer">🎥 YouTube</a>
          </div>
        </div>
      </div>
    </section>
  );
}
