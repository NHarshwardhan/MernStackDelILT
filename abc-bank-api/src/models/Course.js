const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  courseName: {
    type: String,
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  fees: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

const Course = mongoose.model("Course", courseSchema);

module.exports = Course;