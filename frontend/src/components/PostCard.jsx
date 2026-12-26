import { useState } from "react";
import { Alert, Avatar, Box, Button, Collapse, Paper, Stack, TextField, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import CommentIcon from "@mui/icons-material/CommentOutlined";
import ShareIcon from "@mui/icons-material/ShareOutlined";
import { api } from "../api";
import { avatarColor, timeAgo } from "../utils";

const Face = ({ name, size = 44 }) => (
  <Avatar sx={{ bgcolor: avatarColor(name), color: "#fff", width: size, height: size }}>
    {name[0].toUpperCase()}
  </Avatar>
);

export default function PostCard({ post, me, onChange }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const liked = post.likes.includes(me);

  // Optimistic update: change the UI first, roll back if the request fails.
  const like = async () => {
    if (busy) return;
    const before = { likes: post.likes, likesCount: post.likesCount };
    const likes = liked ? post.likes.filter((u) => u !== me) : [...post.likes, me];
    onChange(post._id, { likes, likesCount: likes.length });
    setBusy(true);
    setError("");
    try {
      onChange(post._id, await api(`/posts/${post._id}/like`, {}));
    } catch (err) {
      onChange(post._id, before);
      setError(err.message);
    }
    setBusy(false);
  };

  const comment = async (e) => {
    e.preventDefault();
    if (!text.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      onChange(post._id, await api(`/posts/${post._id}/comments`, { text }));
      setText("");
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  const share = async () => {
    const data = { title: "Orbit", text: `@${post.username}: ${post.text}`, url: location.origin };
    try {
      if (navigator.share) return await navigator.share(data);
      await navigator.clipboard.writeText(`${data.text}\n${data.url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // share sheet closed by the user
    }
  };

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Face name={post.username} />
        <Box>
          <Typography fontWeight={700}>@{post.username}</Typography>
          <Typography variant="caption" color="text.secondary">{timeAgo(post.createdAt)}</Typography>
        </Box>
      </Stack>
      {post.text && (
        <Typography mt={1.5} sx={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{post.text}</Typography>
      )}
      {post.image && (
        <Box component="img" src={post.image} alt={`Post by ${post.username}`} loading="lazy"
          onDoubleClick={() => !liked && like()} title="Double-click to like"
          sx={{ width: "100%", maxHeight: 520, objectFit: "contain", bgcolor: "#000", borderRadius: 2, mt: 1.5 }} />
      )}
      {post.likes.length > 0 && (
        <Typography variant="caption" color="text.secondary" display="block" mt={1}>
          Liked by {post.likes.slice(0, 2).join(", ")}
          {post.likes.length > 2 && ` and ${post.likes.length - 2} more`}
        </Typography>
      )}
      <Stack direction="row" justifyContent="space-around" mt={1} pt={1} borderTop={1} borderColor="divider">
        <Button color={liked ? "error" : "inherit"} onClick={like} aria-label="Like"
          startIcon={liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}>
          {post.likesCount}
        </Button>
        <Button color="inherit" startIcon={<CommentIcon />} onClick={() => setOpen(!open)} aria-label="Comments">
          {post.commentsCount}
        </Button>
        <Button color="inherit" startIcon={<ShareIcon />} onClick={share}>
          {copied ? "Copied" : "Share"}
        </Button>
      </Stack>
      {error && <Alert severity="error">{error}</Alert>}
      <Collapse in={open}>
        {post.comments.map((c) => (
          <Stack key={c._id} direction="row" spacing={1} mt={1.5}>
            <Face name={c.username} size={30} />
            <Box bgcolor="action.hover" borderRadius={3} px={1.5} py={0.75} minWidth={0}>
              <Typography variant="caption" fontWeight={700}>
                @{c.username} <Box component="span" color="text.secondary">{timeAgo(c.createdAt)}</Box>
              </Typography>
              <Typography variant="body2" sx={{ wordBreak: "break-word" }}>{c.text}</Typography>
            </Box>
          </Stack>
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