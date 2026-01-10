import express from "express";
import Review from "../models/Review.js";

const router = express.Router();

// CREATE review
router.post("/", async (req, res, next) => {
  try {
    const review = await Review.create(req.body);
    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
});

// DELETE review
router.delete("/:id", async (req, res, next) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: "Review deleted" });
  } catch (error) {
    next(error);
  }
});

// GET reviews for a movie
router.get("/movie/:movieId", async (req, res, next) => {
    try {
      const reviews = await Review.find({ movie: req.params.movieId });
      res.json(reviews);
    } catch (error) {
      next(error);
    }
  });
  

export default router;
