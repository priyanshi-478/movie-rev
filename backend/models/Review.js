import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Movie",
      required: true
    },
    user: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      required: true
    },
    comment: String
  },
  { timestamps: true }
);

const Review = mongoose.model("Review", reviewSchema);
export default Review;

