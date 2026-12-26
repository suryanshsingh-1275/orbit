import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = Router();

const session = ({ _id, username }) => ({
  username,
  token: jwt.sign({ id: _id, username }, process.env.JWT_SECRET, { expiresIn: "7d" }),
});

router.post("/signup", async (req, res) => {
  const { username, email, password } = req.body;
  if (![username, email, password].every((v) => typeof v === "string"))
    return res.status(400).json({ message: "All fields are required" });
  if (!/^\w{3,20}$/.test(username))
    return res.status(400).json({ message: "Username: 3-20 letters, numbers or _" });
  if (!/^\S+@\S+\.\S+$/.test(email))
    return res.status(400).json({ message: "Enter a valid email" });
  if (password.length < 6)
    return res.status(400).json({ message: "Password needs 6+ characters" });

  try {
    const user = await User.create({ username, email, password: await bcrypt.hash(password, 10) });
    res.status(201).json(session(user));
  } catch (err) {
    if (err.code !== 11000) throw err;
    res.status(409).json({ message: "Username or email already taken" });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email).trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return res.status(401).json({ message: "Wrong email or password" });
  res.json(session(user));
});

export default router;