const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

let posts = [];
let post_Id = 1;
let commentCounter = 1;

app.get("/", (req, res) => {
  res.json({ status: "api running" });
});

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.get("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "invalid post id" });
  const post = posts.find(p => p.id === id)
  if (!post) return res.status(404).json({ error: "post does not found" });
  res.json(post);
});

app.post("/posts", (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) return res.status(400).json({ error: "post title and content are required" });
  const newPost = {
    id: post_Id++,
    title,
    content,
    createdAt: new Date().toISOString(),
    comments: []
  };
  posts.push(newPost);
  res.status(201).json(newPost);
});


app.post("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "invalid post id" });
  const post = posts.find(p => p.id === id);
  if (!post) return res.status(404).json({ error: "post does not found" });
  const { Author, Text } = req.body;
  if (!Text) return res.status(400).json({ error: "Comment text cannot be empty" });
  const new_Comment = {
    id: commentCounter++,
    Author: Author || "Anonymous",
    Text,
    createdAt: new Date().toISOString()
  };
  post.comments.push(new_Comment);
  res.status(201).json(new_Comment);
});


app.get("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "invalid id" });
  const post = posts.find(p => p.id === id);
  if (!post) return res.status(404).json({ error: "post not found" });
  res.json(post.comments);
});


app.listen(port, () => {
  console.log("Server is running successfully on port " + port);
});
