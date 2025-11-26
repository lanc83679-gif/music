import { useState, useEffect, useRef } from "react";
export default function UserPanel({ user, onLogout }) {
  // Aquí guardaremos las canciones
  const [songs, setSongs] = useState([]);
  // Estos guardan lo que escribe el usuario en los cuadros de texto
  const [name, setName] = useState("");
  const [artist, setArtist] = useState("");
  const [image, setImage] = useState("");
  const [audio, setAudio] = useState(null); // canción que está sonando
  const [editId, setEditId] = useState(null); // saber si estamos editando
  // Número de canción que se muestra en el carrusel
  const [carouselIndex, setCarouselIndex] = useState(0);
  // Para buscar canciones
  const [search, setSearch] = useState("");
  // Tema claro/oscuro
  const [theme, setTheme] = useState("dark");
  // Para poder controlar el audio (play, pausa)
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  // Cuando se abre la página, cargamos las canciones guardadas
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("songs")) || [];
    setSongs(stored);
  }, []);
  // El carrusel avanza solo cada 3 segundos
  useEffect(() => {
    if (songs.length > 0) {
      const timer = setInterval(() => {
        setCarouselIndex((prev) => (prev + 1) % songs.length);
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [songs]);
  // Cambiar tema claro ↔ oscuro
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");
  // Filtrar canciones por búsqueda
  const filteredSongs = songs.filter((s) => {
    const n = s.name?.toLowerCase() || "";
    const a = s.artist?.toLowerCase() || "";
    return n.includes(search.toLowerCase()) || a.includes(search.toLowerCase());
  });
  // Agregar o editar canción
  const addOrEditSong = () => {
    if (!name || !artist || !image || !audio)
      return alert("Llene todos los campos");
    const newSong = { name, artist, image, audio };
    let updatedSongs;
    // Si estamos editando
    if (editId !== null) {
      updatedSongs = songs.map((s, i) => (i === editId ? newSong : s));
    } else {
      // Si estamos agregando nueva
      updatedSongs = [...songs, newSong];
    }
    // Guardamos en memoria local
    setSongs(updatedSongs);
    localStorage.setItem("songs", JSON.stringify(updatedSongs));
    // Limpiamos los cuadros
    setName("");
    setArtist("");
    setImage("");
    setAudio(null);
    setEditId(null);
  };
  // Borrar canción
  const deleteSong = (i) => {
    const updated = songs.filter((_, idx) => idx !== i);
    setSongs(updated);
    localStorage.setItem("songs", JSON.stringify(updated));
  };
  // Preparar canción para edición
  const editSong = (s, i) => {
    setName(s.name);
    setArtist(s.artist);
    setImage(s.image);
    setAudio(s.audio || null);
    setEditId(i);
  };
  // Reproducir canción
  const playSong = (song) => {
    if (audioRef.current) audioRef.current.pause();
    setAudio(song);
    setIsPlaying(true);
    setTimeout(() => {
      if (audioRef.current) audioRef.current.play();
    }, 0);
  };
  // Pausar o seguir reproduciendo
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };
  // Cambiar canción del carrusel manualmente
  const nextCarousel = () =>
    setCarouselIndex((carouselIndex + 1) % filteredSongs.length);

  const prevCarousel = () =>
    setCarouselIndex((carouselIndex - 1 + filteredSongs.length) % filteredSongs.length);

  // Estilos del modo claro/oscuro
  const styles = {
    light: {
      background: "#f7f7f7",
      card: "#fff",
      text: "#222",
      button: "#1DB954",
      accent: "#ffcb05",
    },
    dark: {
      background: "#121212",
      card: "#1E1E1E",
      text: "#fff",
      button: "#1DB954",
      accent: "#1DB954",
    },
  };

  const themeStyle = styles[theme];

  // Canción actual en el carrusel
  const currentSong =
    filteredSongs.length > 0 ? filteredSongs[carouselIndex] : null;

  return (
    <div
      style={{
        backgroundColor: themeStyle.background,
        color: themeStyle.text,
        minHeight: "100vh",
        padding: 20,
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Encabezado con bienvenida, botón de tema y cerrar sesión */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <h2>
          Bienvenido {user.username}{" "}
          {user.role === "admin" ? "(Admin)" : "(Usuario)"}
        </h2>

        <div>
          <button
            onClick={toggleTheme}
            style={{
              marginRight: 10,
              padding: "8px 12px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              background: themeStyle.button,
              color: themeStyle.card,
            }}
          >
            Cambiar a {theme === "light" ? "oscuro" : "claro"}
          </button>

          <button
            onClick={onLogout}
            style={{
              padding: "8px 12px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              background: "#FF4C4C",
              color: "white",
            }}
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      {/* Cuadro para buscar canciones */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <input
          placeholder="Buscar canción o artista..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: 10,
            width: "60%",
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        />
      </div>

      {/* Formulario visible solo si es admin */}
      {user.role === "admin" && (
        <div
          style={{
            display: "grid",
            gap: 10,
            maxWidth: 400,
            margin: "0 auto 40px auto",
            background: themeStyle.card,
            padding: 20,
            borderRadius: 10,
            boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          <input
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            placeholder="Artista"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
          />
          <input
            placeholder="URL Imagen"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
          <input
            placeholder="URL Audio"
            value={audio || ""}
            onChange={(e) => setAudio(e.target.value)}
          />
          <button
            onClick={addOrEditSong}
            style={{
              background: themeStyle.button,
              color: themeStyle.card,
              padding: "10px",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            {editId !== null ? "Guardar Cambios" : "Agregar Canción"}
          </button>
        </div>
      )}

      {/* Carrusel de canciones grandes */}
      {currentSong && (
        <div
          style={{
            textAlign: "center",
            marginBottom: 40,
            position: "relative",
          }}
        >
          <button
            onClick={prevCarousel}
            style={{
              position: "absolute",
              left: "15%",
              top: "40%",
              fontSize: 30,
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: themeStyle.accent,
            }}
          >
            {"<"}
          </button>

          <div
            style={{
              display: "inline-block",
              background: themeStyle.card,
              padding: 20,
              borderRadius: 20,
              boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
            }}
          >
            <img
              src={currentSong.image}
              alt={currentSong.name}
              style={{ width: 150, height: 150, borderRadius: 15 }}
            />
            <h2>{currentSong.name}</h2>
            <p>{currentSong.artist}</p>

            {/* Botón para reproducir */}
            <button
              onClick={() => playSong(currentSong)}
              style={{
                background: themeStyle.button,
                color: themeStyle.card,
                padding: "5px 10px",
                border: "none",
                borderRadius: 6,
                cursor: "pointer",
                marginTop: 5,
              }}
            >
              {audio === currentSong && isPlaying ? "Pausar" : "Reproducir"}
            </button>
          </div>

          <button
            onClick={nextCarousel}
            style={{
              position: "absolute",
              right: "15%",
              top: "40%",
              fontSize: 30,
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: themeStyle.accent,
            }}
          >
            {">"}
          </button>
        </div>
      )}

      {/* Lista de canciones con tarjetas */}
      <h3 style={{ textAlign: "center" }}>Canciones Registradas</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: 20,
          marginTop: 20,
        }}
      >
        {filteredSongs.map((s, i) => (
          <div
            key={i}
            style={{
              background: themeStyle.card,
              color: themeStyle.text,
              borderRadius: 12,
              padding: 15,
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              transition: "transform 0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
          >
            <img
              src={s.image}
              alt={s.name}
              style={{ width: 100, height: 100, borderRadius: 12 }}
            />
            <h4>{s.name}</h4>
            <p>{s.artist}</p>

            {/* Botón de reproducir */}
            <button
              onClick={() => playSong(s)}
              style={{
                background: themeStyle.button,
                color: themeStyle.card,
                marginTop: 5,
                border: "none",
                padding: "5px 10px",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              {audio === s && isPlaying ? "Pausar" : "Reproducir"}
            </button>

            {/* Estos botones solo aparecen si es administrador */}
            {user.role === "admin" && (
              <div>
                <button
                  onClick={() => editSong(s, i)}
                  style={{
                    background: themeStyle.button,
                    color: themeStyle.card,
                    margin: "5px",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: 6,
                    cursor: "pointer",
                  }}
                >
                  Editar
                </button>

                <button
                  onClick={() => deleteSong(i)}
                  style={{
                    background: "#ff4d4d",
                    color: "#fff",
                    margin: "5px",
                    border: "none",
                    padding: "5px 10px",
                    borderRadius: 6,
                    cursor: "pointer",
                  }}
                >
                  Eliminar
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Reproductor invisible que controla el sonido */}
      <audio
        ref={audioRef}
        src={audio?.audio}
        onEnded={() => setIsPlaying(false)}
      />
    </div>
  );
}
