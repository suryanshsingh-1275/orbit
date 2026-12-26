import mongoose from "mongoose";

// Likes and comments are embedded, so the app needs only two collections.
const commentSchema = new mongoose.Schema(
  { username: String, text: { type: String, required: true, maxlength: 500 } },
  { timestamps: true }
);

const postSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    text: { type: String, default: "", maxlength: 2000 },
    image: { type: String, default: "" }, // compressed data URL
    likes: [String], // usernames
    comments: [commentSchema],
    likesCount: { type: Number, default: 0 },
    commentsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

postSchema.index({ likesCount: -1, _id: -1 });
postSchema.index({ commentsCount: -1, _id: -1 });

export default mongoose.model("Post", postSchema);