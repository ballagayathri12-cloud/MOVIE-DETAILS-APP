import { Link } from "react-router-dom";
import "../styles/MovieCard.css";

function MovieCard({ movie, addFavorite }) {
  return (
    <Link
      to={`/movie/${movie.id}`}
      style={{ textDecoration: "none", color: "white" }}
    >
      <div className="movie-card">
        <img src={movie.poster} alt={movie.title} />

        <h3>{movie.title}</h3>

        <p>{movie.year}</p>

        <p>⭐ {movie.rating}</p>

        <button
          onClick={(e) => {
            e.preventDefault();
            addFavorite(movie);
          }}
        >
          Add to Favorites
        </button>
      </div>
    </Link>
  );
}

export default MovieCard;