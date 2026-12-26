import { createContext } from "react";
import { createTheme } from "@mui/material/styles";

export const ColorMode = createContext({ mode: "dark", toggle: () => {} });

export default function makeTheme(mode) {
  const dark = mode === "dark";
  return createTheme({
    palette: {
      mode,
      primary: { main: dark ? "#2f86ff" : "#1565d8" },
      warning: { main: "#f5a20b" },
      background: dark
        ? { default: "#090e1b", paper: "#111a2e" }
        : { default: "#f2f5fb", paper: "#ffffff" },
    },
    shape: { borderRadius: 16 },
    components: {
      MuiButton: { styleOverrides: { root: { textTransform: "none", borderRadius: 999, fontWeight: 700 } } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
      MuiChip: { styleOverrides: { root: { fontWeight: 600, height: 36, borderRadius: 999 } } },
    },
  });
}