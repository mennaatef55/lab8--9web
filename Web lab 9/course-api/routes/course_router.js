const express = require("express");
const router = express.Router();
const Course = require("../models/Course");

router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch courses"});
  }
});

router.get("/:title", async (req, res) => {
  try {
    const c = await Course.findOne({ title: req.params.title });
    if (!c) return res.status(404).json({ message: "Course not found" });
    res.json(c);
  } catch (err) {
    res.status(400).json({ message: "Invalid course title" });
  }
});

router.post("/", async (req, res) => {
  try {
    const c = new Course(req.body);
    const s = await c.save();
    res.status(201).json(s);
  } catch (err) {
    res.status(400).json({ message: "Failed to create course" });
  }
});

router.put("/:title", async (req, res) => {
  try {
    const u = await Course.findOneAndUpdate(
      { title: req.params.title },
      req.body,
      { new: true }
    );
    if (!u) return res.status(404).json({ message: "Course not found" });
    res.json(u);
  } catch (err) {
    res.status(400).json({ message: "Failed to update course" });
  }
});

router.delete("/:title", async (req, res) => {
  try {
    const d = await Course.findOneAndDelete({ title: req.params.title });
    if (!d) return res.status(404).json({ message: "Course not found" });
    res.json({ message: "Course successfully deleted" });
  } catch (err) {
    res.status(400).json({ message: "Failed to delete course" });
  }
});

module.exports = router;
