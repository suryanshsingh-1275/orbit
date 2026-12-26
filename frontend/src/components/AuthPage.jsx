import { useState } from "react";
import { Alert, Button, Container, Paper, Stack, TextField, Typography } from "@mui/material";
import { api } from "../api";

export default function AuthPage({ onAuth }) {
  const [signup, setSignup] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const form = Object.fromEntries(new FormData(e.target));
      onAuth(await api(`/auth/${signup ? "signup" : "login"}`, form));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ py: 8 }}>
      <Typography variant="h3" fontWeight={800} textAlign="center" mb={1}>Orbit</Typography>
      <Typography color="text.secondary" textAlign="center" mb={3}>Share what is on your mind.</Typography>
      <Paper variant="outlined" sx={{ p: 3 }}>
        <Stack component="form" spacing={2} onSubmit={submit}>
          {error && <Alert severity="error">{error}</Alert>}
          {signup && <TextField name="username" label="Username" required />}
          <TextField name="email" type="email" label="Email" required />
          <TextField name="password" type={show ? "text" : "password"} label="Password" required />
          <Button size="small" sx={{ alignSelf: "flex-end" }} onClick={() => setShow(!show)}>
            {show ? "Hide password" : "Show password"}
          </Button>
          <Button type="submit" variant="contained" size="large" disabled={busy}>
            {busy ? "Please wait..." : signup ? "Sign up" : "Log in"}
          </Button>
          <Button onClick={() => { setSignup(!signup); setError(""); }}>
            {signup ? "Have an account? Log in" : "New here? Sign up"}
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}