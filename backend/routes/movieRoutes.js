import express from "express";
import Movie from "../models/Movie.js";

const router = express.Router();

// GET all movies
router.get("/", async (req, res, next) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    next(error);
  }
});

// GET single movie
router.get("/:id", async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    res.json(movie);
  } catch (error) {
    next(error);
  }
});

export default router;
