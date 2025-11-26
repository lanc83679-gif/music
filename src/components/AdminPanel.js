import { useState, useEffect } from "react";
// Traemos herramientas para guardar valores y actualizar la pantalla cuando cambian.
export default function AdminPanel({ onLogout }) {
  // Esta función es la pantalla especial para el administrador.
  const [songs, setSongs] = useState([]);
  // Aquí guardamos TODAS las canciones registradas.
  const [name, setName] = useState("");
  // Aquí guardamos el nombre de la canción que se va a agregar o editar.
  const [artist, setArtist] = useState("");
  // Aquí guardamos el nombre del artista.
  const [image, setImage] = useState("");
  // Aquí guardamos la imagen (en forma de link).
  const [audio, setAudio] = useState("");
  // Aquí guardamos el audio (también un link).
  const [editIndex, setEditIndex] = useState(null);
  // Este número nos dice si estamos editando una canción ya existente.
  // Si vale "null", significa que estamos agregando una canción nueva.
  // ---------------------------------------------
  // Al entrar al panel, cargamos las canciones guardadas antes
  // ---------------------------------------------
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("songs")) || [];
    // Revisamos si hay canciones guardadas en la memoria del navegador.
    setSongs(stored);
    // Y las guardamos en nuestra variable "songs".
  }, []);
  // ---------------------------------------------
  // Función que guarda todas las canciones actualizadas
  // ---------------------------------------------
  const saveSongs = (updatedSongs) => {
    setSongs(updatedSongs);
    // Cambiamos la lista de canciones en la pantalla.

    localStorage.setItem("songs", JSON.stringify(updatedSongs));
    // Guardamos la lista completa en la memoria del navegador.
  };
  // ---------------------------------------------
  // Agregar o modificar una canción
  // ---------------------------------------------
  const addOrEditSong = () => {
    // Esta función se ejecuta cuando presionamos el botón de agregar.
    if (!name || !artist || !audio) {
      // Si falta nombre, artista o audio…
      alert("Llena todos los campos (incluyendo audio)");
      return; // Nos detenemos.
    }
    const newSong = {
      name,
      artist,
      image: image || "/default_cover.jpg",
      // Si no ponen imagen, usamos una por defecto.

      audio // Aquí guardamos el link del audio.
    };
    let updated;
    if (editIndex !== null) {
      // SI editIndex NO es nulo, significa que estamos editando.
      updated = songs.map((s, i) =>
        i === editIndex ? newSong : s
      );
      // Reemplazamos SOLO la canción que estamos editando.
      setEditIndex(null);
      // Y volvemos a estado normal.
    } else {
      // Si editIndex es nulo, entonces estamos agregando.
      updated = [...songs, newSong];
      // Metemos la nueva canción al final del arreglo.
    }
    saveSongs(updated);
    // Guardamos todo en la memoria.
    // Dejamos los campos en blanco para que el formulario se limpie.
    setName("");
    setArtist("");
    setImage("");
    setAudio("");
  };


  // ---------------------------------------------
  // Editar una canción existente
  // ---------------------------------------------
  const editSong = (index) => {
    const s = songs[index];
    // Tomamos la canción seleccionada.

    setName(s.name);
    setArtist(s.artist);
    setImage(s.image);
    setAudio(s.audio);
    // Llenamos los campos con sus valores.

    setEditIndex(index);
    // Decimos que estamos editando esta canción en particular.
  };
  // ---------------------------------------------
  // Eliminar canción
  // ---------------------------------------------
  const deleteSong = (index) => {
    if (window.confirm("¿Deseas eliminar esta canción?")) {
      // Preguntamos antes de borrar.

      const updated = songs.filter((_, i) => i !== index);
      // Quitamos la canción correspondiente de la lista.

      saveSongs(updated);
      // Guardamos la lista nueva.
    }
  };
  // ---------------------------------------------
  // Esta parte es la pantalla que ve el administrador
  // ---------------------------------------------
  return (
    <div
      style={{
        backgroundColor: "#121212",
        minHeight: "100vh",
        padding: "40px",
        color: "white",
        fontFamily: "Arial, sans-serif"
      }}
    >
      {/* ------------------- ENCABEZADO ------------------- */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px"
        }}
      >
        <h2 style={{ color: "#1DB954" }}>Panel Admin</h2>
        {/* Título del panel */}
        <button
          onClick={onLogout}
          // Cuando el administrador presiona este botón, cierra sesión.
          style={{
            padding: "10px",
            backgroundColor: "#FF4C4C",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            color: "white"
          }}
        >
          Cerrar Sesión
        </button>
      </div>
      {/* ------------------- FORMULARIO ------------------- */}
      <div style={{ marginBottom: "20px" }}>

        <input
          placeholder="Nombre canción"
          value={name}
          onChange={e => setName(e.target.value)}
          // Guardamos lo que la persona escribe.

          style={{
            padding: "12px",
            margin: "5px",
            borderRadius: "8px",
            border: "none",
            width: "30%"
          }}
        />
        <input
          placeholder="Artista"
          value={artist}
          onChange={e => setArtist(e.target.value)}

          style={{
            padding: "12px",
            margin: "5px",
            borderRadius: "8px",
            border: "none",
            width: "30%"
          }}
        />
        <input
          placeholder="URL de la imagen"
          value={image}
          onChange={e => setImage(e.target.value)}

          style={{
            padding: "12px",
            margin: "5px",
            borderRadius: "8px",
            border: "none",
            width: "30%"
          }}
        />
        <input
          placeholder="URL del audio"
          value={audio}
          onChange={e => setAudio(e.target.value)}

          style={{
            padding: "12px",
            margin: "5px",
            borderRadius: "8px",
            border: "none",
            width: "30%"
          }}
        />
        <button
          onClick={addOrEditSong}
          // Al presionar este botón, agregamos o guardamos cambios.
          style={{
            padding: "12px",
            margin: "5px",
            backgroundColor: "#1DB954",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          {editIndex !== null ? "Guardar Cambios" : "Agregar Canción"}
          {/* Si editamos muestra un texto, si agregamos muestra otro */}
        </button>
      </div>

      {/* ------------------- LISTA DE CANCIONES ------------------- */}
      <ul>
        {songs.map((s, i) => (
          <li
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "10px",
              backgroundColor: "#1E1E1E",
              padding: "10px",
              borderRadius: "10px"
            }}
          >
            <img
              src={s.image}
              alt={s.name}
              style={{
                width: "60px",
                height: "60px",
                objectFit: "cover",
                borderRadius: "8px",
                marginRight: "15px"
              }}
            />
            <span style={{ flex: 1 }}>
              {s.name} - {s.artist}
            </span>
            {/* Si tiene audio, lo mostramos con su reproductor */}
            {s.audio && (
              <audio controls src={s.audio} style={{ marginRight: "10px" }} />
            )}
            <button
              onClick={() => editSong(i)}
              style={{
                marginRight: "5px",
                backgroundColor: "#FFD700",
                border: "none",
                padding: "8px",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Editar
            </button>
            <button
              onClick={() => deleteSong(i)}
              style={{
                backgroundColor: "#FF4C4C",
                border: "none",
                padding: "8px",
                borderRadius: "6px",
                cursor: "pointer",
                color: "white"
              }}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
