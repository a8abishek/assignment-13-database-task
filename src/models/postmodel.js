import mongoose from "mongoose";

//create schema
const postSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 100,
  },
  content: {
    type: String,
    required: true,
    minlength: 10,
  },

  authorEmail: {
    type: String,
    required: true,
    match: [
      /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
      "Only Gmail addresses are allowed",
    ],
  },
});

// create model
const post = mongoose.model("post", postSchema);

export default post;
