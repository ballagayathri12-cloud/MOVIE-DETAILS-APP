import { useState } from "react";
import "../styles/Home.css";
import movies from "../data/movies";
import MovieCard from "../components/MovieCard";

function Home({ favorites, setFavorites }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("");

  const filteredMovies = movies
    .filter((movie) => {
      const matchesSearch = movie.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        movie.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "rating-high") {
        return b.rating - a.rating;
      }

      if (sortBy === "rating-low") {
        return a.rating - b.rating;
      }

      if (sortBy === "year-new") {
        return b.year - a.year;
      }

      if (sortBy === "year-old") {
        return a.year - b.year;
      }

      return 0;
    });

  const addFavorite = (movie) => {
    const exists = favorites.find(
      (fav) => fav.id === movie.id
    );

    if (!exists) {
      setFavorites([...favorites, movie]);
    }
  };

  return (
    <div>
      <div className="hero">
        <h1>🎬 MovieHub</h1>
        <p>
          Discover, search, and save your
          favorite movies.
        </p>
      </div>

      <h2>Popular Movies</h2>

      <input
        className="search-box"
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }
      >
        <option value="All">All</option>
        <option value="Action">Action</option>
        <option value="Sci-Fi">Sci-Fi</option>
        <option value="Drama">Drama</option>
      </select>

      <select
        value={sortBy}
        onChange={(e) =>
          setSortBy(e.target.value)
        }
      >
        <option value="">
          Sort By
        </option>

        <option value="rating-high">
          Rating High to Low
        </option>

        <option value="rating-low">
          Rating Low to High
        </option>

        <option value="year-new">
          Newest First
        </option>

        <option value="year-old">
          Oldest First
        </option>
      </select>

      <p>
        Showing {filteredMovies.length} movies
      </p>

      {filteredMovies.length === 0 ? (
        <h2>No movies found</h2>
      ) : (
        <div className="movies-container">
          {filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              addFavorite={addFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;