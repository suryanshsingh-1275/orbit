import { createTheme } from "@mui/material/styles";

export default createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#1d7bff" },
    warning: { main: "#f5a20b" },
    background: { default: "#0a0f1d", paper: "#0f172a" },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiButton: { styleOverrides: { root: { textTransform: "none", borderRadius: 999, fontWeight: 700 } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
  },
});