import { useContext } from "react";
import { AppBar, Avatar, Box, Container, IconButton, Toolbar, Tooltip, Typography } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import DarkModeIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeIcon from "@mui/icons-material/LightModeOutlined";
import { ColorMode } from "../theme";
import { avatarColor } from "../utils";

export default function TopBar({ username, onLogout }) {
  const { mode, toggle } = useContext(ColorMode);
  return (
    <AppBar position="sticky" elevation={0} color="transparent"
      sx={{ bgcolor: "background.default", borderBottom: 1, borderColor: "divider" }}>
      <Container maxWidth="sm" disableGutters>
        <Toolbar sx={{ gap: 1 }}>
          <Box flexGrow={1}>
            <Typography variant="h5" fontWeight={800}>Social</Typography>
            <Typography variant="caption" color="text.secondary">Hi, @{username}</Typography>
          </Box>
          <IconButton onClick={toggle} color="warning" aria-label="Switch theme">
            {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
          <Avatar sx={{ bgcolor: avatarColor(username), color: "#fff" }}>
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