import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, Button, Chip, CircularProgress, Container, Stack, Typography } from "@mui/material";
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

  return (
    <Container maxWidth="sm" sx={{ px: 1.5, py: 2 }}>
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
        {loading && <CircularProgress sx={{ alignSelf: "center" }} />}
        {!loading && !error && !posts.length && (
          <Typography textAlign="center" color="text.secondary">No posts yet. Create the first one.</Typography>
        )}
        {!loading && cursor && <Button onClick={() => load(cursor)}>Load more</Button>}
      </Stack>
    </Container>
  );
}