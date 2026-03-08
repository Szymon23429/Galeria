import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  CssBaseline,
  IconButton,
  Tooltip,
  createTheme,
  ThemeProvider,
} from "@mui/material";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";

function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  const darkTheme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: { main: "#1976d2" },
      background: {
        default: darkMode ? "#121212" : "#f5f5f5",
        paper: darkMode ? "#1e1e1e" : "#fff",
      },
      text: {
        primary: darkMode ? "#fff" : "#000",
        secondary: darkMode ? "#aaa" : "#555",
      },
    },
    transitions: {
      duration: {
        standard: 300, // czas przejścia 300ms
      },
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = isLogin
      ? "http://localhost:8080/api/auth/login"
      : "http://localhost:8080/api/auth/register";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) throw new Error("Błąd logowania/rejestracji");

      const data = await res.json();

      if (isLogin) {
        localStorage.setItem("token", data.accessToken);
        localStorage.setItem("email", data.email);
        alert("Zalogowano!");
        window.location.href = "/";
      } else {
        alert("Zarejestrowano pomyślnie!");
        setIsLogin(true);
      }
    } catch (err) {
      alert("Błąd: " + err.message);
    }
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "background.default",
          p: 2,
          transition: "all 0.3s ease", // animacja całego tła
        }}
      >
        <Box
          sx={{
            bgcolor: "background.paper",
            p: 6,
            borderRadius: 3,
            boxShadow: 3,
            width: 360,
            position: "relative",
            transition: "all 0.3s ease", // animacja boxa
          }}
        >
          {/* Dark mode button */}
          <Tooltip title={darkMode ? "Tryb jasny" : "Tryb ciemny"}>
            <IconButton
              onClick={() => setDarkMode(!darkMode)}
              sx={{ position: "absolute", top: 8, right: 8 }}
            >
              {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>

          <Typography
            variant="h4"
            textAlign="center"
            mb={3}
            sx={{ transition: "color 0.3s ease" }} // animacja koloru tekstu
          >
            {isLogin ? "Logowanie" : "Rejestracja"}
          </Typography>

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              sx={{ transition: "all 0.3s ease" }}
            />
            <TextField
              label="Hasło"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              sx={{ transition: "all 0.3s ease" }}
            />
            <Button type="submit" variant="contained" color="primary">
              {isLogin ? "Zaloguj" : "Zarejestruj"}
            </Button>
          </form>

          <Button
            onClick={() => setIsLogin(!isLogin)}
            sx={{ mt: 2 }}
            color="secondary"
            fullWidth
          >
            {isLogin
              ? "Nie masz konta? Zarejestruj się"
              : "Masz konto? Zaloguj się"}
          </Button>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default LoginRegister;
