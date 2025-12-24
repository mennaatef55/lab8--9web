const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/course_router");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/courseDB")
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error(err));


app.use("/api/courses", courseRouter);

app.listen(3000, () => console.log("Server running on port 3000"));
