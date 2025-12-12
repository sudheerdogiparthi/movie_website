import React, { useState } from "react";
import "./styles/MovieModal.css";
import { toEmbedURL } from "../utils/toEmbedURL";

const MovieModal = ({ movie, closeModal }) => {
  const [showTrailer, setShowTrailer] = useState(false);

  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={closeModal}>X</button>

        {!showTrailer ? (
          <>
            <img src={movie.poster} alt={movie.title || "poster"} />
            <div className="modal-info">
              <h2>{movie.title} ({movie.year})</h2>
              <p>Rating: {movie.rating}</p>
              <p>{movie.overview}</p>

              {movie.trailer ? (
                <button
                  className="modal-action-btn"
                  onClick={() => setShowTrailer(true)}
                >
                  Watch Trailer
                </button>
              ) : (
                <p>No trailer available</p>
              )}
            </div>
          </>
        ) : (
          <div className="trailer-container">
            <iframe
              width="100%"
              height="350"
              src={toEmbedURL(movie.trailer /* options: , { autoplay:true, mute:true } */)}
              title="Trailer"
              frameBorder="0"
              allowFullScreen
            ></iframe>

            <button
              className="modal-action-btn"
              onClick={() => setShowTrailer(false)}
            >
              Back to Details
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
