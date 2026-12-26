import { useState } from "react";
import { Alert, Box, Button, IconButton, Paper, Stack, TextField, Typography } from "@mui/material";
import PhotoCameraIcon from "@mui/icons-material/PhotoCameraOutlined";
import SendIcon from "@mui/icons-material/Send";
import CloseIcon from "@mui/icons-material/Close";
import { api } from "../api";
import { compressImage } from "../image";

export default function CreatePost({ onCreated }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const pick = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      setImage(await compressImage(file));
      setError("");
    } catch {
      setError("Could not read that image");
    }
  };

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      onCreated(await api("/posts", { text, image }));
      setText("");
      setImage("");
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" fontWeight={700} mb={1}>Create Post</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <TextField
        variant="standard" fullWidth multiline minRows={2} placeholder="What's on your mind?"
        value={text} onChange={(e) => setText(e.target.value)} inputProps={{ maxLength: 2000 }}
      />
      {image && (
        <Box position="relative" mt={1}>
          <Box component="img" src={image} alt="Selected" width="100%" borderRadius={2} />
          <IconButton onClick={() => setImage("")} aria-label="Remove image"
            sx={{ position: "absolute", top: 8, right: 8, bgcolor: "background.paper" }}>
            <CloseIcon />
          </IconButton>
        </Box>
      )}
      <Stack direction="row" justifyContent="space-between" mt={1}>
        <IconButton component="label" color="primary" aria-label="Add image">
          <PhotoCameraIcon />
          <input hidden type="file" accept="image/*" onChange={pick} />
        </IconButton>
        <Button variant="outlined" color="inherit" startIcon={<SendIcon />}
          disabled={busy || (!text.trim() && !image)} onClick={submit}>
          {busy ? "Posting..." : "Post"}
        </Button>
      </Stack>
    </Paper>
  );
}