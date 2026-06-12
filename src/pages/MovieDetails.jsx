import { useParams } from "react-router-dom";
import movies from "../data/movies";
import "../styles/MovieDetails.css";

function MovieDetails() {
  const { id } = useParams();

  const movie = movies.find(
    (movie) => movie.id === Number(id)
  );

  if (!movie) {
    return <h2>Movie not found</h2>;
  }

  return (
    <div className="details-container">
      <img
        src={movie.poster}
        alt={movie.title}
        className="details-poster"
      />

      <div className="details-info">
        <h1>{movie.title}</h1>

        <p>
          <strong>Year:</strong> {movie.year}
        </p>

        <p>
          <strong>Rating:</strong> ⭐ {movie.rating}
        </p>

        <p>
          <strong>Category:</strong> {movie.category}
        </p>

        <p>{movie.description}</p>
      </div>
    </div>
  );
}

export default MovieDetails;