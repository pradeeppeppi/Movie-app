import React, { useState } from "react";

function MovieCard({ title, genre, rating, poster }) {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLikes(likes + 1);
    setLiked(true);
  };

  return (
    <div className="movie-card">
      <img src={poster} alt={title} />

      <h2>{title}</h2>

      <p>
        <b>Genre:</b> {genre}
      </p>

      <p>
        <b>Rating:</b> ⭐ {rating}
      </p>

      <button onClick={handleLike}>
        ❤️ Like ({likes})
      </button>

      {liked && <h3>Liked!</h3>}
    </div>
  );
}

export default MovieCard;