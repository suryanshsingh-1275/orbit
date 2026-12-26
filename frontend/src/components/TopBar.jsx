import { AppBar, Avatar, Box, Container, IconButton, Toolbar, Tooltip, Typography } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { avatarColor } from "../utils";

export default function TopBar({ username, onLogout }) {
  return (
    <AppBar position="sticky" elevation={0}
      sx={{ bgcolor: "rgba(9,14,27,0.85)", backdropFilter: "blur(10px)", borderBottom: 1, borderColor: "divider" }}>
      <Container maxWidth="sm" disableGutters>
        <Toolbar sx={{ gap: 1 }}>
          <Box flexGrow={1}>
            <Typography variant="h5" fontWeight={800}>Social</Typography>
            <Typography variant="caption" color="text.secondary">Hi, @{username}</Typography>
          </Box>
          <Avatar sx={{ bgcolor: avatarColor(username), color: "#fff", border: "2px solid #f5a20b" }}>
            {username[0].toUpperCase()}
          </Avatar>
          <Tooltip title="Log out">
            <IconButton onClick={onLogout} aria-label="Log out"><LogoutIcon /></IconButton>
          </Tooltip>
        </Toolbar>
      </Container>
    </AppBar>
  );
}