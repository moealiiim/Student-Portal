import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { RegistrationProvider } from "./context/RegistrationContext.jsx";

// Bootstrap CSS & JS (för t.ex. Navbar toggler/collapse)
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

// Material UI Theme (valfritt för enhetlig look)
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1976d2" },
    secondary: { main: "#6c757d" },
  },
  typography: {
    fontFamily: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Arial", "sans-serif"].join(","),
  },
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RegistrationProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </RegistrationProvider>
    </ThemeProvider>
  </React.StrictMode>
);