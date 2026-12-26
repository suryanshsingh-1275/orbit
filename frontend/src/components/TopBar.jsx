import { AppBar, Avatar, Container, IconButton, Toolbar, Typography } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";

export default function TopBar({ username, onLogout }) {
  return (
    <AppBar position="sticky" elevation={0} sx={{ bgcolor: "background.default" }}>
      <Container maxWidth="sm" disableGutters>
        <Toolbar sx={{ gap: 1 }}>
          <Typography variant="h5" fontWeight={800} flexGrow={1}>Social</Typography>
          <Avatar sx={{ bgcolor: "warning.main" }}>{username[0].toUpperCase()}</Avatar>
          <IconButton onClick={onLogout} aria-label="Log out"><LogoutIcon /></IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
}