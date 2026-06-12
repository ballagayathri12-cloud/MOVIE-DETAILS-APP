import "../styles/Favorites.css";

function Favorites({ favorites, setFavorites }) {
  const removeFavorite = (id) => {
    const updatedMovies = favorites.filter(
      (movie) => movie.id !== id
    );

    setFavorites(updatedMovies);
  };

  if (favorites.length === 0) {
    return <h2>No favorite movies yet.</h2>;
  }

  return (
    <div className="favorites-container">
      <h1>Favorite Movies</h1>

      {favorites.map((movie) => (
        <div
          className="favorite-card"
          key={movie.id}
        >
          <h3>{movie.title}</h3>

          <button
            onClick={() =>
              removeFavorite(movie.id)
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default Favorites;