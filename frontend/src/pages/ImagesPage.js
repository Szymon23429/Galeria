import React, { useState, useEffect } from "react";
import {
  Grid, Card, CardMedia, CardContent, Typography,
  Modal, Box, Button, Chip, IconButton, CircularProgress,
  Tooltip, Snackbar, Alert
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import FavoriteIcon from "@mui/icons-material/Favorite";
import CssBaseline from "@mui/material/CssBaseline";

const API_URL = "http://localhost:8080";

function ImagesPage() {
    const [allTags, setAllTags] = useState([
  "zwierzę","kot","pies","krajobraz","przyroda","miasto","architektura","morze","góry"
]);
    const [newTag, setNewTag] = useState("");
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [filterTag, setFilterTag] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [likedImages, setLikedImages] = useState([]);
  const [showLiked, setShowLiked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [snack, setSnack] = useState({ open: false, msg: "", type: "success" });

  const darkTheme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: { main: "#90caf9" },
      background: {
        default: darkMode ? "#121212" : "#f5f5f5",
        paper: darkMode ? "#1e1e1e" : "#fff"
      },
      text: {
        primary: darkMode ? "#fff" : "#000",
        secondary: darkMode ? "#aaa" : "#555"
      }
    }
  });

useEffect(() => {
  const saved = JSON.parse(localStorage.getItem("likedImages") || "[]");

  fetchImages().then(data => {
    const updated = data.map(img => ({
      ...img,
      likes: saved.includes(img.id) ? img.likes + 1 : img.likes
    }));
    setImages(updated);      // ustawiamy obrazy z poprawną liczbą likes
    setLikedImages(saved);   // dopiero teraz zapisujemy stan polubionych
  });
}, []);


  const fetchImages = async (tag = "") => {
  setLoading(true);
  try {
    const url = tag
      ? `${API_URL}/api/images?tag=${encodeURIComponent(tag)}`
      : `${API_URL}/api/images`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Błąd HTTP ${res.status}`);
    const data = await res.json();
    return data; // nie zmieniamy likes tutaj
  } catch {
    setError("Nie udało się pobrać zdjęć 😕");
    return [];
  } finally {
    setLoading(false);
  }
};

const handleLike = (id) => {
  let newLiked;
  setImages(prev =>
    prev.map(img => {
      if (img.id === id) {
        const liked = likedImages.includes(id);
        // Jeśli już polubione, zmniejszamy licznik, jeśli nie - zwiększamy
        return { ...img, likes: liked ? img.likes - 1 : img.likes + 1 };
      }
      return img;
    })
  );

  if (likedImages.includes(id)) {
    // odkliknięcie
    newLiked = likedImages.filter(likeId => likeId !== id);
  } else {
    // polubienie
    newLiked = [...likedImages, id];
  }

  setLikedImages(newLiked);
  localStorage.setItem("likedImages", JSON.stringify(newLiked));
};

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default", color: "text.primary", py: 3 }}>
        <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
          {/* Nagłówek */}
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography variant="h4" fontWeight="bold">Galeria Zdjęć</Typography>
            <Tooltip title={darkMode ? "Tryb jasny" : "Tryb ciemny"}>
              <IconButton onClick={() => setDarkMode(!darkMode)} color="inherit">
                {darkMode ? <Brightness7Icon /> : <Brightness4Icon />}
              </IconButton>
            </Tooltip>
     <Button
  variant="outlined"
  color="primary"
  sx={{ ml: 2 }}
  onClick={() => {
    localStorage.removeItem("token"); // usuń token
    localStorage.removeItem("email"); // usuń email
    window.location.href = "/login"; // przekierowanie do strony logowania
  }}
>
  Wyloguj
</Button>
          </Box>

          {/* Tagi i polubione */}
       <Box sx={{ mb: 3, display: "flex", gap: 1, flexWrap: "wrap", alignItems: "center" }}>
  {allTags.map(tag => (
    <Chip
      key={tag}
      label={tag}
      clickable
      color={filterTag === tag ? "primary" : "default"}
      sx={{ color: darkMode && filterTag !== tag ? "#fff" : undefined, backgroundColor: darkMode && filterTag !== tag ? "#333" : undefined }}
      onClick={() => { 
        setFilterTag(tag); 
        setShowLiked(false); 
        fetchImages(tag).then(data => setImages(data)); 
      }}
    />
  ))}

  <Button variant="outlined" onClick={() => { setFilterTag(""); setShowLiked(false); fetchImages().then(data => setImages(data)); }}>Reset</Button>

  <Button
    variant={showLiked ? "contained" : "outlined"}
    onClick={() => setShowLiked(prev => !prev)}
    sx={{ ml: 2 }}
  >
    {showLiked ? "Pokazuję polubione" : "Pokaż polubione"}
  </Button>

  {/* Input do dodawania nowego taga */}
  <Box sx={{ display: "flex", alignItems: "center", ml: 2, gap: 1 }}>
    <input 
      type="text" 
      value={newTag} 
      onChange={(e) => setNewTag(e.target.value)} 
      placeholder="Dodaj tag"
      style={{ padding: "4px 8px", borderRadius: 4, border: "1px solid #ccc" }}
    />
    <Button 
      variant="contained" 
      onClick={() => {
        if(newTag && !allTags.includes(newTag)) {
          setAllTags([...allTags, newTag]);
        }
        setNewTag(""); // wyczyść input
      }}
    >
      Dodaj
    </Button>
  </Box>
</Box>


          {/* Galeria */}
          {loading ? (
            <Box sx={{ textAlign: "center", mt: 5 }}><CircularProgress /></Box>
          ) : error ? (
            <Typography color="error" align="center">{error}</Typography>
          ) : (
            <Grid container spacing={3}>
              {(showLiked ? images.filter(img => likedImages.includes(img.id)) : images).map(img => (
                <Grid item xs={12} sm={6} md={4} key={img.id}>
                  <Card
                    sx={{ cursor: "pointer", transition: "0.3s", "&:hover": { transform: "scale(1.03)" } }}
                    onClick={() => setSelectedImage(img)}
                  >
                    <CardMedia component="img" height="200" image={img.url} alt={img.title} loading="lazy" />
                    <CardContent>
                      <Typography variant="h6">{img.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Dodano: {img.dateAdded || "Brak daty"}
                      </Typography>
                      <Box sx={{ mt: 1, display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                        {img.tags.map(tag => <Chip key={tag} label={tag} size="small" />)}
                      </Box>
   <Button
  variant={likedImages.includes(img.id) ? "contained" : "outlined"}
  onClick={(e) => { e.stopPropagation(); handleLike(img.id); }}
  sx={{
    mt: 1,
    minWidth: 40,
    height: 40,
    padding: 0,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  <FavoriteIcon fontSize="medium" />
</Button>

                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}

          {/* Modal */}
   <Modal open={!!selectedImage} onClose={() => setSelectedImage(null)}>
  <Box sx={{
    position: "absolute", top: "50%", left: "50%",
    transform: "translate(-50%, -50%)",
    bgcolor: "background.paper", boxShadow: 24, p: 2, borderRadius: 2
  }}>
    {selectedImage && (
      <>
        <img src={selectedImage.url} alt={selectedImage.title} style={{ maxWidth: "100%", borderRadius: 8 }} />
        <Typography variant="h6" sx={{ mt: 1 }}>{selectedImage.title}</Typography>
        <Typography variant="body2" color="text.secondary">
          Dodano: {selectedImage.dateAdded || "Brak daty"}
        </Typography>

        {/* Input do dodawania nowego tagu */}
        <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
          <input
            type="text"
            placeholder="Dodaj tag"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            style={{ flex: 1, padding: 4, borderRadius: 4, border: "1px solid #ccc" }}
          />
          <Button
            variant="contained"
            onClick={async () => {
              if (!newTag) return;
              const res = await fetch(`${API_URL}/api/images/${selectedImage.id}/tags`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify([newTag]),
              });
              if (res.ok) {
                const updated = await res.json();
                setSelectedImage(updated);
                setImages(prev => prev.map(img => img.id === updated.id ? updated : img));
                setNewTag("");
              }
            }}
          >
            Dodaj
          </Button>
        </Box>
      </>
    )}
  </Box>
</Modal>


          {/* Snackbar */}
          <Snackbar open={snack.open} autoHideDuration={2000} onClose={() => setSnack({ ...snack, open: false })}>
            <Alert onClose={() => setSnack({ ...snack, open: false })} severity={snack.type} sx={{ width: '100%' }}>
              {snack.msg}
            </Alert>
          </Snackbar>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default ImagesPage;
