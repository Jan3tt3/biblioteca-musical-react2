import React from "react";
import "./styles.css";

const Song = ({ song, onAdd, showAddButton = true, actionLabel = "Agregar a mi biblioteca" }) => {
  // song: { id, title, artist, duration }
  return (
    <div className="song-card">
      <div className="song-main">
        <div className="song-meta">
          <h3 className="song-title">{song.title}</h3>
          <p className="song-artist">{song.artist}</p>
        </div>
        <div className="song-duration">{song.duration}</div>
      </div>

      {showAddButton && (
        <div className="song-actions">
          <button className="btn-add" onClick={() => onAdd(song)}>
            {actionLabel}
          </button>
        </div>
      )}
    </div>
  );
};

export default Song;
