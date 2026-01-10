import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    year: Number,
    runtime: Number,          // 👈 was duration
    genre: [String],
    rating: Number,
    description: String,
    poster: String,
    backdrop: String,         // 👈 REQUIRED
    director: String,         // 👈 REQUIRED
    cast: [String]            // 👈 REQUIRED
  },
  { timestamps: true }
);

const Movie = mongoose.model("Movie", movieSchema);
export default Movie;
