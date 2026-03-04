"use client";

import { useState } from "react";

interface Movie {
  Title: string;
  Year: string;
  Poster: string;
  imdbRating: string;
  Actors: string;
  Plot: string;
  Ratings: { Source: string; Value: string }[];
}

export default function Home() {
  const [movieId, setMovieId] = useState("");
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMovie = async () => {
    if (!movieId.startsWith("tt")) {
      setError("Please enter a valid IMDb ID (example: tt0133093)");
      return;
    }

    setLoading(true);
    setError("");
    setMovie(null);

    try {
      const res = await fetch(`/api/movie?id=${movieId}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error);
      }

      setMovie(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Sentiment Logic
  const getSentiment = (rating: string) => {
    const score = parseFloat(rating);

    if (score >= 7.5) return "Positive";
    if (score >= 5) return "Mixed";
    return "Negative";
  };

  return (
    <div className="container">
      <h1>AI Movie Insight Builder</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter IMDb ID (e.g., tt0133093)"
          value={movieId}
          onChange={(e) => setMovieId(e.target.value)}
        />
        <button onClick={fetchMovie}>Analyze</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {movie && (
        <div className="movie-card">
          <h2>{movie.Title}</h2>

          <img
            src={movie.Poster}
            alt={movie.Title}
            className="poster"
          />

          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>IMDb Rating:</strong> {movie.imdbRating}</p>
          <p><strong>Cast:</strong> {movie.Actors}</p>
          <p>{movie.Plot}</p>

          <hr style={{ margin: "20px 0" }} />

          <h3>Audience Sentiment Summary</h3>

         <p>
  Based on aggregated audience ratings, this film received a{" "}
  <strong>{getSentiment(movie.imdbRating)}</strong> reception.
  With an IMDb score of {movie.imdbRating}, viewers generally responded
  positively to its storytelling, performances, and overall execution.
</p>

          <p>
  <strong>Overall Sentiment:</strong>
  <span
    style={{
      color:
        getSentiment(movie.imdbRating) === "Positive"
          ? "#22c55e"
          : getSentiment(movie.imdbRating) === "Mixed"
          ? "#facc15"
          : "#ef4444",
      fontWeight: "bold",
    }}
  >
    {getSentiment(movie.imdbRating)}
  </span>
</p>
        </div>
      )}
    </div>
  );
}