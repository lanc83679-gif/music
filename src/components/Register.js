import { useState } from "react";
// Traemos una herramienta que nos permite guardar valores y cambiarlos,
// como el nombre, la contraseña y el tipo de usuario.
export default function Register() {
  // Esta función dibuja la pantalla de registro.
  const [username, setUsername] = useState("");
  // Aquí guardamos lo que la persona escribe como nombre de usuario.
  const [password, setPassword] = useState("");
  // Aquí guardamos lo que la persona escribe como contraseña.
  const [role, setRole] = useState("user");
  // Aquí guardamos el tipo de usuario (usuario normal o administrador).
  // Por defecto será "user".
  const handleRegister = () => {
    // Esta función se ejecuta cuando la persona hace clic en "Registrarse".
    if (!username || !password) {
      // Si el nombre o la contraseña están vacíos…
      alert("Llena todos los campos");
      // Mostramos un mensaje avisando que falta información.
      return; // Nos detenemos aquí.
    }
    const users = JSON.parse(localStorage.getItem("users")) || [];
    // Sacamos todos los usuarios que ya existen en la memoria del navegador.
    // Si no hay ninguno, usamos un arreglo vacío para evitar errores.
    if (users.find(u => u.username === username)) {
      // Buscamos si ya existe un usuario con ese nombre.
      alert("Usuario ya existe");
      // Si encontramos uno igual, avisamos y detenemos el registro.
      return;
    }
    users.push({ username, password, role });
    // Si todo está bien, agregamos el nuevo usuario (nombre, contraseña, rol)
    // al arreglo de usuarios.
    localStorage.setItem("users", JSON.stringify(users));
    // Guardamos nuevamente la lista completa de usuarios en la memoria.
    alert("Registrado correctamente");
    // Avisamos que ya quedó registrado.
    setUsername("");
    setPassword("");
    // Limpiamos los campos para que queden vacíos en pantalla.
  };
  // Aquí empieza lo que se muestra visualmente en la pantalla.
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
      {/* Esta es la tarjeta donde está el formulario de registro */}

      <h2 style={{ color: "#1DB954", marginBottom: "20px" }}>
        Registro
      </h2>
      {/* Título del formulario */}
      <input
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "8px",
          border: "none"
        }}
        placeholder="Usuario"
        // Texto que aparece cuando está vacío.
        value={username}
        // Lo que escribimos queda guardado en "username".
        onChange={e => setUsername(e.target.value)}
        // Cada vez que escribimos, actualizamos el valor.
      />
      <input
        type="password"
        // Esto hace que los caracteres de la contraseña aparezcan ocultos.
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
      />
      <select
        // Cuadro para elegir si el usuario será normal o administrador.
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "8px",
          border: "none"
        }}
        value={role}
        onChange={e => setRole(e.target.value)}
      >
        <option value="user">Usuario</option>
        <option value="admin">Administrador</option>
        {/* Estas son las dos opciones posibles */}
      </select>
      <button
        onClick={handleRegister}
        // Cuando se presiona, intentamos registrar al usuario.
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
        Registrarse
      </button>
      {/* Este es el botón que confirma el registro */}
    </div>
  );
}
