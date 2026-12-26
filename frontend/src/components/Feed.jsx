import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, Button, Chip, Container, Fab, Paper, Skeleton, Stack, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { api } from "../api";
import CreatePost from "./CreatePost";
import PostCard from "./PostCard";

const TABS = { latest: "All Post", liked: "Most Liked", commented: "Most Commented" };

export default function Feed({ me }) {
  const [sort, setSort] = useState("latest");
  const [posts, setPosts] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const request = useRef(0); // ignores late replies from a previous tab

  const load = useCallback(async (next) => {
    const id = ++request.current;
    setLoading(true);
    setError("");
    try {
      const data = await api(`/posts?sort=${sort}${next ? `&cursor=${next}` : ""}`);
      if (id !== request.current) return;
      setPosts((old) =>
        next ? [...old, ...data.posts.filter((p) => !old.some((o) => o._id === p._id))] : data.posts
      );
      setCursor(data.nextCursor);
    } catch (err) {
      if (id === request.current) setError(err.message);
    }
    if (id === request.current) setLoading(false);
  }, [sort]);

  useEffect(() => {
    setPosts([]);
    setCursor(null);
    load();
  }, [load]);

  const update = (id, changes) =>
    setPosts((old) => old.map((p) => (p._id === id ? { ...p, ...changes } : p)));

  // The composer's textarea is the first one on the page.
  const newPost = () => {
    document.querySelector("textarea")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Container maxWidth="sm" sx={{ px: 1.5, pt: 2, pb: 10 }}>
      <Stack spacing={2}>
        <CreatePost onCreated={(p) => (sort === "latest" ? setPosts((old) => [p, ...old]) : setSort("latest"))} />
        <Stack direction="row" spacing={1} sx={{ overflowX: "auto" }}>
          {Object.entries(TABS).map(([key, label]) => (
            <Chip key={key} label={label} variant="outlined"
              color={sort === key ? "primary" : "default"} onClick={() => setSort(key)} />
          ))}
        </Stack>
        {posts.map((p) => <PostCard key={p._id} post={p} me={me} onChange={update} />)}
        {error && <Alert severity="error" action={<Button onClick={() => load(cursor)}>Retry</Button>}>{error}</Alert>}
        {loading && [1, 2].map((n) => (
          <Paper key={n} variant="outlined" sx={{ p: 2 }}>
            <Skeleton width="40%" />
            <Skeleton variant="rounded" height={160} />
          </Paper>
        ))}
        {!loading && !error && !posts.length && (
          <Typography textAlign="center" color="text.secondary">No posts yet. Create the first one.</Typography>
        )}
        {!loading && cursor && <Button onClick={() => load(cursor)}>Load more</Button>}
      </Stack>
      <Fab color="primary" aria-label="New post" sx={{ position: "fixed", right: 20, bottom: 20 }}
        onClick={newPost}>
        <AddIcon />
      </Fab>
    </Container>
  );
}