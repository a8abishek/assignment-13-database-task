import express from "express";
import post from "../models/postmodel.js";

const postrouter = express.Router();

/* =========================
   GET all posts
   ========================= */
postrouter.get("/getPosts", async (req, res) => {
  try {
    const posts = await post.find();
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* =========================
   ADD new post
   ========================= */
postrouter.post("/addPosts", async (req, res) => {
  try {
    const { title, content, authorEmail } = req.body;

    const newPost = new post({
      title,
      content,
      authorEmail, // required because of schema validation
    });

    await newPost.save();
    res.status(201).json({ message: "Post Added Successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/* =========================
   DELETE post by ID
   ========================= */
postrouter.delete("/delPosts/:id", async (req, res) => {
  try {
    const deletedPost = await post.findByIdAndDelete(req.params.id);

    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({ message: "Post Deleted Successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/* =========================
   UPDATE post by ID
   ========================= */
postrouter.patch("/post/:id", async (req, res) => {
  try {
    const updatedPost = await post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }, // VERY IMPORTANT
    );

    if (!updatedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({ message: "Post Updated Successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default postrouter;
