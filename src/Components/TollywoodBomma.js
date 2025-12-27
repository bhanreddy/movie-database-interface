import React, { useState } from "react";
import "./TollywoodBomma.css";
import TollywoodMovies from "./MoviesDb";

export default function TollywoodBomma() {
    // Loading state
    const [loading, setLoading] = useState(false);

    // Filters & search
    const [selectedGenre, setSelectedGenre] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState("title");

    // Movies (single source of truth)
    const [movies, setMovies] = useState(
        TollywoodMovies.map(movie => ({ ...movie, isFavorite: false }))
    );

    // Rating category
    const getRatingCategory = (rating) => {
        if (rating >= 4.8) return "excellent";
        if (rating >= 4.5) return "good";
        if (rating >= 4) return "average";
        return "poor";
    };

    // Genres
    const genres = ["All", ...new Set(movies.map(movie => movie.genre))];

    // Filter + search + sort
    const filteredMovies = movies
        .filter((movie) => {
            const query = searchQuery.toLowerCase();
            const matchesSearch =
                movie.name.toLowerCase().includes(query) ||
                movie.genre.toLowerCase().includes(query) ||
                movie.cast.toLowerCase().includes(query) ||
                movie.director.toLowerCase().includes(query) ||
                movie.description.toLowerCase().includes(query) ||
                movie.year.toString().includes(query);

            const matchesGenre =
                selectedGenre === "All" || movie.genre === selectedGenre;

            return matchesSearch && matchesGenre;
        })
        .sort((a, b) => {
            switch (sortBy) {
                case "title":
                    return a.name.localeCompare(b.name);
                case "rating":
                    return b.rating - a.rating;
                case "year":
                    return b.year - a.year;
                case "genre":
                    return a.genre.localeCompare(b.genre);
                default:
                    return 0;
            }
        });

    // Toggle favorite
    const handleFavorite = (movie) => {
        const updatedMovies = movies.map((m) =>
            m.id === movie.id
                ? { ...m, isFavorite: !m.isFavorite }
                : m
        );
        setMovies(updatedMovies);
    };

    // Derived favorites
    const favoriteMovies = movies.filter(movie => movie.isFavorite);

    return (
        <div className="TollywoodMovies">
            <header className="navBar">
                <h1>TollywoodBomma</h1>
            </header>

            {loading ? (
                <div className="loading-spinner">
                    <p>Loading Tollywood Bomma...</p>
                </div>
            ) : (
                <>
                    {/* Search */}
                    <div className="search-container">
                        <input
                            className="search-input"
                            type="text"
                            placeholder="Search movies..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {searchQuery && (
                            <p className="search-Results">
                                Search Results for "{searchQuery}" ({filteredMovies.length})
                            </p>
                        )}
                    </div>

                    {/* Genre Filter */}
                    <div className="filter-section">
                        <h4>Filter By Genre</h4>
                        <div className="genre-buttons">
                            {genres.map((genre) => (
                                <button
                                    key={genre}
                                    className={`genre-button ${selectedGenre === genre ? "active" : ""}`}
                                    onClick={() => setSelectedGenre(genre)}
                                >
                                    {genre}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Sort */}
                    <div className="sortBy">
                        <label>Sort By</label>
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                            <option value="title">Title</option>
                            <option value="rating">Rating</option>
                            <option value="year">Year</option>
                            <option value="genre">Genre</option>
                        </select>
                    </div>

                    {/* Movies Grid */}
                    <div className="movie-grid">
                        {filteredMovies.length > 0 ? (
                            filteredMovies.map((movie) => (
                                <div className="movie-card" key={movie.id}>
                                    <img src={movie.image} alt={movie.name} className="movie-image" />
                                    <h2 className="movie-title">{movie.name}</h2>

                                    <button
                                        onClick={() => handleFavorite(movie)}
                                        className={`favorite-button ${movie.isFavorite ? "fav-red" : "fav-white"}`}
                                    >
                                        ♡ &nbsp; Favorite
                                    </button>

                                    <div className="movie-info">
                                        <p>Year: {movie.year}</p>
                                        <p>Rating: {movie.rating}/5</p>
                                        <p>Cast: {movie.cast}</p>
                                        <p>Genre: {movie.genre}</p>
                                        <p>Director: {movie.director}</p>
                                        <p>Description: {movie.description}</p>
                                    </div>

                                    <button className={`watch-button ${getRatingCategory(movie.rating)}`}>
                                        ▶ Watch Now
                                    </button>
                                </div>
                            ))
                        ) : (
                            <div className="no-movies">
                                <h2>No Movies Found</h2>
                                <p>Try adjusting your search or filters.</p>
                                {(searchQuery || selectedGenre !== "All") && (
                                    <button
                                        className="clear-filters"
                                        onClick={() => {
                                            setSearchQuery("");
                                            setSelectedGenre("All");
                                        }}
                                    >
                                        Clear Filters
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Favorite Movies */}
                    <div className="favorite-movies">
                        <h2>❤️ Favorite Movies</h2>

                        {favoriteMovies.length === 0 && (
                            <p>No favorite movies yet</p>
                        )}

                        <div className="movie-grid">
                            {favoriteMovies.map((movie) => (
                                <div className="movie-card" key={movie.id}>
                                    <img src={movie.image} alt={movie.name} className="movie-image" />
                                    <h2 className="movie-title">{movie.name}</h2>

                                    <button
                                        onClick={() => handleFavorite(movie)}
                                        className={`favorite-button ${movie.isFavorite ? "fav-red" : "fav-white"}`}
                                    >
                                        ♡ &nbsp; Favorite
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
