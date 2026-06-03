const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  name: String,
  age: Number,
  image: String,
  review: String,
  stay: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Stay",
  },
});

module.exports = mongoose.model("Review", reviewSchema);