import { useState } from "react";
// Traemos una herramienta que permite guardar y cambiar datos dentro de la pantalla.
export default function Login({ setUser }) {
  // Esta es la función que dibuja la pantalla de "Iniciar sesión".
  // Recibe "setUser", que sirve para guardar quién inició sesión.
  const [username, setUsername] = useState("");
  // Aquí guardamos el nombre que el usuario escribe.
  const [password, setPassword] = useState("");
  // Aquí guardamos la contraseña que el usuario escribe.
  const handleLogin = () => {
    // Esta función se ejecuta cuando el usuario hace clic en el botón "Entrar".
    const users = JSON.parse(localStorage.getItem("users")) || [];
    // Buscamos en la memoria del navegador si ya existen usuarios registrados.
    // Si no hay nadie guardado, usamos un arreglo vacío para evitar errores.
    const user = users.find(
      u => u.username === username && u.password === password
    );
    // Aquí buscamos entre todos los usuarios uno que tenga
    // el mismo nombre y la misma contraseña que escribió la persona.
    if (!user) {
      // Si NO encontramos coincidencia…
      alert("Usuario o contraseña incorrecta");
      // Mostramos un mensaje.
      return; 
      // Y salimos de la función para no continuar.
    }
    setUser(user);
    // Si sí encontramos al usuario, lo guardamos como "conectado".
  };
  // Aquí empieza lo que se muestra en pantalla.
  return (
    <div
      style={{
        margin: "0 auto",
        maxWidth: "350px",
        backgroundColor: "#1E1E1E",
        padding: "30px",
        borderRadius: "12px"
      }}
    >
      {/* Este cuadro es la tarjeta donde está el formulario */}

      <h2 style={{ color: "#1DB954", marginBottom: "20px" }}>
        Iniciar Sesión
      </h2>
      {/* Título de la pantalla */}


      <input
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "8px",
          border: "none"
        }}
        placeholder="Usuario"
        // Texto que aparece cuando está vacío

        value={username}
        // Lo que escribimos queda guardado en "username"

        onChange={e => setUsername(e.target.value)}
        // Cada vez que el usuario escribe, actualizamos el valor.
      />
      <input
        type="password"
        // Esto oculta la contraseña con puntitos.
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "8px",
          border: "none"
        }}
        placeholder="Contraseña"
        value={password}
        onChange={e => setPassword(e.target.value)}
        // Igual que arriba, pero para la contraseña.
      />
      <button
        onClick={handleLogin}
        // Cuando se presiona, intentamos iniciar sesión.
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#1DB954",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Entrar
      </button>
      {/* Este es el botón para iniciar sesión */}
    </div>
  );
}
