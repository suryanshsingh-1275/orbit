import { useState } from "react";
import { createRoot } from "react-dom/client";
import { CssBaseline, ThemeProvider } from "@mui/material";
import App from "./App";
import makeTheme, { ColorMode } from "./theme";

function Root() {
  const [mode, setMode] = useState(() => localStorage.getItem("mode") || "dark");
  const toggle = () => {
    const next = mode === "dark" ? "light" : "dark";
    localStorage.setItem("mode", next);
    setMode(next);
  };

  return (
    <ColorMode.Provider value={{ mode, toggle }}>
      <ThemeProvider theme={makeTheme(mode)}>
        <CssBaseline enableColorScheme />
        <App />
      </ThemeProvider>
    </ColorMode.Provider>
  );
}

createRoot(document.getElementById("root")).render(<Root />);