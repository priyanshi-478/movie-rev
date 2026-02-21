import express from "express";
import Movie from "../models/Movie.js";

const router = express.Router();

/* ---------- GET top rated movies ---------- */
router.get("/top-rated", async (req, res, next) => {
  try {
    const movies = await Movie.find().sort({ rating: -1 }).limit(10);
    res.json(movies);
  } catch (error) {
    next(error);
  }
});

/* ---------- GET similar movies ---------- */
router.get("/similar/:id", async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.json([]);

    const similar = await Movie.find({
      _id: { $ne: movie._id },
      genre: { $in: movie.genre }
    }).limit(4);

    res.json(similar);
  } catch (error) {
    next(error);
  }
});

/* ---------- GET all movies ---------- */
router.get("/", async (req, res, next) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    next(error);
  }
});

/* ---------- GET single movie ---------- */
router.get("/:id", async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    res.json(movie);
  } catch (error) {
    next(error);
  }
});

export default router;
