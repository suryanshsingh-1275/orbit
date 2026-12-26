import { Router } from "express";
import { isValidObjectId } from "mongoose";
import Post from "../models/Post.js";
import auth from "../middleware/auth.js";

const router = Router();
const PAGE = 5;
const SORTS = { liked: "likesCount", commented: "commentsCount" };

router.param("id", (req, res, next, id) =>
  isValidObjectId(id) ? next() : res.status(404).json({ message: "Post not found" })
);

// Latest uses a cursor on _id; ranked tabs use an offset.
router.get("/", async (req, res) => {
  const { sort, cursor } = req.query;
  const field = SORTS[sort];
  const filter = !field && isValidObjectId(cursor) ? { _id: { $lt: cursor } } : {};
  const skip = field ? Math.max(Number(cursor) || 0, 0) : 0;
  const found = await Post.find(filter)
    .sort(field ? { [field]: -1, _id: -1 } : { _id: -1 })
    .skip(skip)
    .limit(PAGE + 1) // one extra tells us if there is more
    .lean();
  const posts = found.slice(0, PAGE);
  const nextCursor = found.length > PAGE ? (field ? skip + PAGE : posts.at(-1)._id) : null;
  res.json({ posts, nextCursor });
});

router.post("/", auth, async (req, res) => {
  const text = String(req.body.text || "").trim();
  const image = String(req.body.image || "");
  if (!text && !image) return res.status(400).json({ message: "Add text or an image" });
  if (text.length > 2000) return res.status(400).json({ message: "Text is too long" });
  if (image && !/^data:image\/(jpeg|png|webp);base64,/.test(image))
    return res.status(400).json({ message: "Unsupported image" });
  res.status(201).json(await Post.create({ username: req.user.username, text, image }));
});

router.post("/:id/like", auth, async (req, res) => {
  const { username } = req.user;
  const _id = req.params.id;
  // Each update is atomic, so double clicks can't double count.
  const post =
    (await Post.findOneAndUpdate(
      { _id, likes: { $ne: username } },
      { $push: { likes: username }, $inc: { likesCount: 1 } },
      { new: true }
    )) ||
    (await Post.findOneAndUpdate(
      { _id, likes: username },
      { $pull: { likes: username }, $inc: { likesCount: -1 } },
      { new: true }
    ));
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json({ likes: post.likes, likesCount: post.likesCount });
});

router.post("/:id/comments", auth, async (req, res) => {
  const text = String(req.body.text || "").trim();
  if (!text || text.length > 500)
    return res.status(400).json({ message: "Comment must be 1-500 characters" });
  const post = await Post.findByIdAndUpdate(
    req.params.id,
    { $push: { comments: { username: req.user.username, text } }, $inc: { commentsCount: 1 } },
    { new: true }
  );
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.status(201).json({ comments: post.comments, commentsCount: post.commentsCount });
});

export default router;