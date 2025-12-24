const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  instructor: String,
  price: { type: Number, required: true },
  category: { type: String, enum: ["Web Development", "Design", "Marketing"], required: true },
  enrolledStudents: { type: Number, default: 0 }
});

module.exports = mongoose.model("Course", courseSchema);

