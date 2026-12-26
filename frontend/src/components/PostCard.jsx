import { useState } from "react";
import { Avatar, Box, Button, Collapse, Paper, Stack, TextField, Tooltip, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import CommentIcon from "@mui/icons-material/CommentOutlined";
import { api } from "../api";

export default function PostCard({ post, me, onChange }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const liked = post.likes.includes(me);

  // Optimistic update: change the UI first, roll back if the request fails.
  const like = async () => {
    const before = { likes: post.likes, likesCount: post.likesCount };
    const likes = liked ? post.likes.filter((u) => u !== me) : [...post.likes, me];
    onChange(post._id, { likes, likesCount: likes.length });
    setBusy(true);
    try {
      onChange(post._id, await api(`/posts/${post._id}/like`, {}));
    } catch (err) {
      onChange(post._id, before);
      alert(err.message);
    }
    setBusy(false);
  };

  const comment = async (e) => {
    e.preventDefault();
    if (!text.trim() || busy) return;
    setBusy(true);
    try {
      onChange(post._id, await api(`/posts/${post._id}/comments`, { text }));
      setText("");
    } catch (err) {
      alert(err.message);
    }
    setBusy(false);
  };

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Avatar sx={{ bgcolor: "primary.main" }}>{post.username[0].toUpperCase()}</Avatar>
        <Box>
          <Typography fontWeight={700}>@{post.username}</Typography>
          <Typography variant="caption" color="text.secondary">
            {new Date(post.createdAt).toLocaleString()}
          </Typography>
        </Box>
      </Stack>
      {post.text && (
        <Typography mt={1.5} sx={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{post.text}</Typography>
      )}
      {post.image && (
        <Box component="img" src={post.image} alt={`Post by ${post.username}`} loading="lazy"
          width="100%" borderRadius={2} mt={1.5} />
      )}
      <Stack direction="row" justifyContent="space-around" mt={1}>
        <Tooltip title={post.likes.join(", ")}>
          <Button color={liked ? "error" : "inherit"} onClick={like} disabled={busy}
            startIcon={liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}>
            {post.likesCount}
          </Button>
        </Tooltip>
        <Button color="inherit" startIcon={<CommentIcon />} onClick={() => setOpen(!open)}>
          {post.commentsCount}
        </Button>
      </Stack>
      <Collapse in={open}>
        {post.likes.length > 0 && (
          <Typography variant="body2" color="text.secondary">Liked by {post.likes.join(", ")}</Typography>
        )}
        {post.comments.map((c) => (
          <Typography key={c._id} variant="body2" mt={1} sx={{ wordBreak: "break-word" }}>
            <b>@{c.username}</b> {c.text}
          </Typography>
        ))}
        <Stack component="form" direction="row" spacing={1} mt={1.5} onSubmit={comment}>
          <TextField size="small" fullWidth placeholder="Write a comment" value={text}
            onChange={(e) => setText(e.target.value)} inputProps={{ maxLength: 500 }} />
          <Button type="submit" variant="contained" disabled={busy || !text.trim()}>Send</Button>
        </Stack>
      </Collapse>
    </Paper>
  );
}